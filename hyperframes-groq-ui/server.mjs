import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync, createReadStream } from "node:fs";
import { join, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const PORT = Number(process.env.PORT || 3456);
const PUBLIC_DIR = join(__dirname, "public");
const PROJECT_DIR = join(__dirname, "projects", "current");
const HYPERFRAMES_CLI =
  process.env.HYPERFRAMES_CLI ||
  "C:\\Users\\datnxm\\Downloads\\hyperframes\\skills\\hyperframes\\scripts\\plugin-cli.mjs";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".mp4": "video/mp4",
};

const DEFAULT_HTML = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body {
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #F4EFE6;
        font-family: "Montserrat", sans-serif;
        color: #15295E;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        background-color: #F4EFE6;
        background-image:
          linear-gradient(to right, rgba(21, 41, 94, 0.08) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(21, 41, 94, 0.08) 1px, transparent 1px);
        background-size: 48px 48px;
      }
      .hero {
        position: absolute;
        left: 160px;
        top: 360px;
        width: 1600px;
      }
      .kicker {
        font-family: "JetBrains Mono", monospace;
        font-size: 32px;
        font-weight: 700;
        color: #0F766E;
        margin-bottom: 18px;
      }
      .title {
        font-size: 92px;
        font-weight: 900;
        line-height: 1.08;
        letter-spacing: -0.03em;
      }
      .accent { color: #E04826; }
      .sub {
        margin-top: 24px;
        font-size: 38px;
        font-weight: 600;
        color: #475569;
      }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="8" data-width="1920" data-height="1080">
      <div id="hero" class="clip hero" data-start="0" data-duration="8" data-track-index="0">
        <div id="kicker" class="kicker">HYPERFRAMES × GROQ STUDIO</div>
        <h1 id="title" class="title">NHẬP PROMPT ĐỂ TẠO <span class="accent">VIDEO HTML</span></h1>
        <p id="sub" class="sub">Dán Groq API Key ở cột trái, mô tả video bạn muốn và bấm Tạo video.</p>
      </div>
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.fromTo("#kicker", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: "power4.out" }, 0.05);
      tl.fromTo("#title", { opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.4, ease: "power4.out" }, 0.2);
      tl.fromTo("#sub", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35, ease: "power4.out" }, 0.45);
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;

function ensureProjectInitialized() {
  mkdirSync(PROJECT_DIR, { recursive: true });
  const hfJson = join(PROJECT_DIR, "hyperframes.json");
  if (!existsSync(hfJson)) {
    writeFileSync(
      hfJson,
      JSON.stringify(
        {
          $schema: "https://hyperframes.heygen.com/schema/hyperframes.json",
          paths: { blocks: "compositions", components: "compositions/components", assets: "assets" },
        },
        null,
        2,
      ),
    );
  }
  const indexPath = join(PROJECT_DIR, "index.html");
  if (!existsSync(indexPath)) {
    writeFileSync(indexPath, DEFAULT_HTML, "utf8");
  }
}

function readJsonBody(req) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolveBody(raw ? JSON.parse(raw) : {});
      } catch (err) {
        rejectBody(err);
      }
    });
    req.on("error", rejectBody);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function extractHtmlFromResponse(text) {
  const fenceMatch = /```html\s*([\s\S]*?)```/i.exec(text) || /```\s*([\s\S]*?)```/i.exec(text);
  const candidate = (fenceMatch ? fenceMatch[1] : text).trim();
  const docStart = candidate.search(/<!doctype\s+html|<html/i);
  if (docStart >= 0) return candidate.slice(docStart);
  return candidate;
}

const HYPERFRAMES_SYSTEM_PROMPT = `You are a motion-design engineer generating a single-file HyperFrames composition (index.html) that renders deterministically to MP4 at 1920x1080, 30fps.

STRICT HYPERFRAMES CONTRACT:
1. Return ONLY a complete, self-contained HTML document (<!doctype html>...</html>). No explanations outside the code block.
2. Include GSAP: <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>.
3. Root element: <div id="root" data-composition-id="main" data-start="0" data-duration="DURATION" data-width="1920" data-height="1080"> with exact 1920x1080 dimensions and overflow: hidden.
4. Every timed scene/element has class="clip", a unique id, data-start (seconds), data-duration (seconds), and data-track-index="0" (or non-overlapping lane).
5. Build ONE paused GSAP timeline and register it LAST:
   window.__timelines = window.__timelines || {};
   const tl = gsap.timeline({ paused: true });
   ...tweens...
   window.__timelines["main"] = tl;
   tl.seek(0);
6. NEVER use Date.now(), unseeded Math.random(), network fetches, setTimeout/setInterval, requestAnimationFrame, or repeat: -1.
7. NEVER tween display, visibility, or autoAlpha on a .clip element; animate opacity or child elements inside the .clip.
8. NEVER set CSS transform on an element that GSAP transforms; set start transforms inside tl.fromTo(..., { ... }, { ... }, time).
9. Use tl.fromTo() with explicit absolute start times. When targeting the same element with multiple tl.fromTo() calls, put immediateRender: false on every call after the earliest one.
10. Keep all text >= 28px (Montserrat / Inter / JetBrains Mono / Oswald), high contrast, inside safe margins (>= 120px left/right, >= 80px top/bottom), and never empty at t = 0.`;

function runCli(args, cwd) {
  return new Promise((resolveCli) => {
    const child = spawn(process.execPath, [HYPERFRAMES_CLI, ...args], {
      cwd,
      env: process.env,
      windowsHide: true,
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("close", (code) => resolveCli({ code, stdout, stderr }));
    child.on("error", (err) => resolveCli({ code: 1, stdout, stderr: err.message }));
  });
}

function injectPreviewBridge(html) {
  const bridge = `<script>
    window.__timelines = window.__timelines || {};
    window.addEventListener("message", (ev) => {
      if (!ev.data || ev.data.type !== "hf-preview-seek") return;
      const t = Number(ev.data.time || 0);
      for (const tl of Object.values(window.__timelines)) {
        if (tl && typeof tl.seek === "function") tl.seek(t, false);
      }
      document.querySelectorAll(".clip").forEach((el) => {
        if (el.id === "root") return;
        const start = parseFloat(el.dataset.start || "0");
        const dur = parseFloat(el.dataset.duration || "9999");
        const active = t >= start && t < start + dur;
        el.style.visibility = active ? "visible" : "hidden";
      });
    });
  </script>`;
  if (html.includes("</head>")) {
    return html.replace(
      "</head>",
      `<script>window.__timelines = window.__timelines || {};</script></head>`,
    ).replace("</body>", `${bridge}</body>`);
  }
  return html + bridge;
}

ensureProjectInitialized();

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://localhost:${PORT}`);
    const pathname = url.pathname;

    if (req.method === "GET" && pathname === "/api/project") {
      const indexPath = join(PROJECT_DIR, "index.html");
      const mp4Path = join(PROJECT_DIR, "output.mp4");
      const html = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : DEFAULT_HTML;
      const match = /data-duration="([^"]+)"/.exec(html);
      const duration = match ? Number(match[1]) || 10 : 10;
      const hasMp4 = existsSync(mp4Path);
      const mp4Size = hasMp4 ? statSync(mp4Path).size : 0;
      return sendJson(res, 200, { html, duration, hasMp4, mp4Size, projectDir: PROJECT_DIR });
    }

    if (req.method === "POST" && pathname === "/api/save") {
      const body = await readJsonBody(req);
      if (typeof body.html !== "string" || !body.html.trim()) {
        return sendJson(res, 400, { error: "Missing html" });
      }
      writeFileSync(join(PROJECT_DIR, "index.html"), body.html, "utf8");
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "POST" && pathname === "/api/generate") {
      const body = await readJsonBody(req);
      const apiKey = String(body.apiKey || "").trim();
      const model = String(body.model || "llama-3.3-70b-versatile").trim();
      const prompt = String(body.prompt || "").trim();
      const duration = Math.max(3, Math.min(60, Number(body.duration || 12)));
      const mode = String(body.mode || "create"); // "create" | "edit" | "fix"
      const currentHtml = typeof body.currentHtml === "string" ? body.currentHtml : "";

      if (!apiKey) return sendJson(res, 400, { error: "Vui lòng nhập Groq API Key." });
      if (!prompt) return sendJson(res, 400, { error: "Vui lòng nhập mô tả video." });

      let userMessage = "";
      if (mode === "edit" && currentHtml) {
        userMessage = `Modify this existing HyperFrames index.html according to the request while keeping valid HyperFrames contract.\n\nREQUEST: ${prompt}\n\nCURRENT HTML:\n${currentHtml}`;
      } else if (mode === "fix" && currentHtml) {
        userMessage = `Fix all lint/layout/craft issues reported below in this HyperFrames index.html.\n\nREPORT:\n${prompt}\n\nCURRENT HTML:\n${currentHtml}`;
      } else {
        userMessage = `Create a rich, visually clean ${duration}-second HyperFrames video (1920x1080, data-duration="${duration}") with clear typography, custom SVG graphics/diagrams, and smooth GSAP motion.\n\nTOPIC / REQUEST:\n${prompt}`;
      }

      const systemPrompt = HYPERFRAMES_SYSTEM_PROMPT.replaceAll("DURATION", String(duration));
      const groqResp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.35,
          max_tokens: 8192,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userMessage },
          ],
        }),
      });

      const groqData = await groqResp.json();
      if (!groqResp.ok) {
        return sendJson(res, groqResp.status, {
          error: groqData?.error?.message || `Groq API error (${groqResp.status})`,
        });
      }

      const rawText = groqData?.choices?.[0]?.message?.content || "";
      const html = extractHtmlFromResponse(rawText);
      if (!html.toLowerCase().includes("<html")) {
        return sendJson(res, 500, { error: "Model không trả về HTML hợp lệ.", rawText });
      }

      writeFileSync(join(PROJECT_DIR, "index.html"), html, "utf8");
      const durMatch = /data-duration="([^"]+)"/.exec(html);
      return sendJson(res, 200, {
        ok: true,
        html,
        duration: durMatch ? Number(durMatch[1]) || duration : duration,
        usage: groqData?.usage || null,
      });
    }

    if (req.method === "POST" && pathname === "/api/check") {
      const result = await runCli(["check", "--json"], PROJECT_DIR);
      let parsed = null;
      const jsonStart = result.stdout.indexOf("{");
      if (jsonStart >= 0) {
        try {
          parsed = JSON.parse(result.stdout.slice(jsonStart));
        } catch {
          // keep raw output
        }
      }
      return sendJson(res, 200, {
        ok: result.code === 0,
        code: result.code,
        report: parsed,
        stdout: result.stdout,
        stderr: result.stderr,
      });
    }

    if (req.method === "POST" && pathname === "/api/render") {
      const body = await readJsonBody(req);
      const quality = ["draft", "looks", "delivery"].includes(body.quality) ? body.quality : "draft";
      const result = await runCli(["render", "--quality", quality, "-o", "output.mp4"], PROJECT_DIR);
      const mp4Path = join(PROJECT_DIR, "output.mp4");
      const hasMp4 = existsSync(mp4Path);
      return sendJson(res, result.code === 0 ? 200 : 500, {
        ok: result.code === 0 && hasMp4,
        code: result.code,
        mp4Url: hasMp4 ? `/projects/current/output.mp4?t=${Date.now()}` : null,
        mp4Size: hasMp4 ? statSync(mp4Path).size : 0,
        stdout: result.stdout,
        stderr: result.stderr,
      });
    }

    if (req.method === "GET" && pathname === "/preview-frame/") {
      const indexPath = join(PROJECT_DIR, "index.html");
      const html = existsSync(indexPath) ? readFileSync(indexPath, "utf8") : DEFAULT_HTML;
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(injectPreviewBridge(html));
    }

    if (req.method === "GET" && pathname === "/projects/current/output.mp4") {
      const mp4Path = join(PROJECT_DIR, "output.mp4");
      if (!existsSync(mp4Path)) {
        res.writeHead(404);
        return res.end("Not found");
      }
      const stat = statSync(mp4Path);
      const range = req.headers.range;
      if (range) {
        const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
        const start = parseInt(startStr, 10);
        const end = endStr ? parseInt(endStr, 10) : stat.size - 1;
        res.writeHead(206, {
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Accept-Ranges": "bytes",
          "Content-Length": end - start + 1,
          "Content-Type": "video/mp4",
        });
        return createReadStream(mp4Path, { start, end }).pipe(res);
      }
      res.writeHead(200, { "Content-Length": stat.size, "Content-Type": "video/mp4" });
      return createReadStream(mp4Path).pipe(res);
    }

    // Serve static files from public/
    const rel = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    const target = resolve(PUBLIC_DIR, rel);
    if (!target.startsWith(PUBLIC_DIR) || !existsSync(target) || statSync(target).isDirectory()) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = extname(target);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    return createReadStream(target).pipe(res);
  } catch (err) {
    return sendJson(res, 500, { error: err?.message || "Internal server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`HyperFrames + Groq Basic UI running at http://127.0.0.1:${PORT}`);
  console.log(`Project dir: ${PROJECT_DIR}`);
});
