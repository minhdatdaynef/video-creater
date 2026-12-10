param(
  [Parameter(Mandatory=$true)][string]$ProjectDir,
  [string]$TimelineFile = "timeline.json",
  [string]$OutputName = "",
  [switch]$SkipCheck,
  [switch]$SkipTTS,
  [switch]$NoAudioBed
)

$ErrorActionPreference = "Stop"
$cli = "C:\Users\datnxm\Downloads\hyperframes\skills\hyperframes\scripts\plugin-cli.mjs"
$skillResources = Join-Path (Split-Path $PSScriptRoot -Parent) "resources"
$projPath = (Resolve-Path $ProjectDir).Path
$tlPath = Join-Path $projPath $TimelineFile
if (!(Test-Path $tlPath)) { throw "Missing timeline config: $tlPath" }

$cfg = Get-Content $tlPath -Raw -Encoding UTF8 | ConvertFrom-Json
$slug = if ($cfg.slug) { $cfg.slug } else { Split-Path $projPath -Leaf }
if (-not $OutputName) { $OutputName = "$slug-andrew.mp4" }
$outMp4 = Join-Path $projPath $OutputName
$durationTotal = [double]$cfg.durationSec
if ($durationTotal -lt 60) { throw "Duration ($durationTotal s) is below 60s minimum rule." }

$voDir = Join-Path $projPath "assets\vo"
$thumbDir = Join-Path $projPath "thumbnails"
$verDir = Join-Path $projPath ".hyperframes\artifacts\verify"
New-Item -ItemType Directory -Force -Path $voDir, $thumbDir, $verDir | Out-Null

# 1. Optional Edge-TTS generation from timeline.json voiceover lines
if (-not $SkipTTS -and $cfg.audioClips) {
  Write-Host "[1/5] Checking/generating voiceover MP3s (en-US-AndrewNeural --rate=+6%)..."
  foreach ($clip in $cfg.audioClips) {
    $mp3 = Join-Path $projPath $clip.src
    if ($clip.text -and !(Test-Path $mp3)) {
      $prevEAP = $ErrorActionPreference; $ErrorActionPreference = "Continue"
      python -m edge_tts --voice en-US-AndrewNeural --rate=+6% --text $clip.text --write-media $mp3
      $ec = $LASTEXITCODE
      $ErrorActionPreference = $prevEAP
      if ($ec -ne 0) { throw "edge-tts failed for $($clip.src)" }
    }
    if (!(Test-Path $mp3)) { throw "Missing voiceover file: $mp3" }
  }
}

# 2. Validate with HyperFrames check
if (-not $SkipCheck) {
  Write-Host "[2/5] Running hyperframes check --safe-zone shorts..."
  Push-Location $projPath
  try {
    $prevEAP = $ErrorActionPreference; $ErrorActionPreference = "Continue"
    node $cli check --json --safe-zone shorts --timeout 90000 | Out-Null
    $ec = $LASTEXITCODE
    $ErrorActionPreference = $prevEAP
    if ($ec -ne 0) { throw "hyperframes check failed" }
  } finally { Pop-Location }
}

# 3. Capture keyframe snapshots (Hook 1.0-1.5s/frame, Body 4-5s/frame) via Chrome
$atTimes = ($cfg.snapshots | ForEach-Object { [string]$_.at }) -join ","
Write-Host "[3/5] Capturing $($cfg.snapshots.Count) keyframe snapshots at [$atTimes]..."
Push-Location $projPath
try {
  $prevEAP = $ErrorActionPreference; $ErrorActionPreference = "Continue"
  $snapOut = node $cli snapshot --at $atTimes --timeout 90000 2>&1
  $ec = $LASTEXITCODE
  $ErrorActionPreference = $prevEAP
  if ($ec -ne 0) { throw "hyperframes snapshot failed.`n$($snapOut -join "`n")" }
  $snapLine = ($snapOut | ForEach-Object { "$_" } | Select-String "snapshots saved to (.+)$" | Select-Object -First 1)
  if (-not $snapLine) { throw "Could not locate snapshot output folder.`n$($snapOut -join "`n")" }
  $snapDir = $snapLine.Matches[0].Groups[1].Value.Trim()
} finally { Pop-Location }

# Build ffmpeg concat manifest + collect exact transition timestamps (seconds)
$concatFile = Join-Path $verDir "frames.txt"
$concatLines = @()
$cutTimesMs = @()
$runningSec = 0.0
for ($i = 0; $i -lt $cfg.snapshots.Count; $i++) {
  $item = $cfg.snapshots[$i]
  $idxStr = "{0:D2}" -f $i
  $candidate = Get-ChildItem $snapDir -Filter "frame-$idxStr-at-*.png" | Select-Object -First 1
  if (-not $candidate) { throw "Snapshot frame-$idxStr missing in $snapDir" }
  $p = $candidate.FullName -replace '\\', '/'
  $concatLines += "file '$p'"
  $concatLines += "duration $($item.hold)"
  $lastFramePath = $p
  if ($i -gt 0) {
    $cutTimesMs += [int]([math]::Round($runningSec * 1000))
  }
  $runningSec += [double]$item.hold
}
$concatLines += "file '$lastFramePath'"
[System.IO.File]::WriteAllLines($concatFile, $concatLines, (New-Object System.Text.UTF8Encoding $false))

# 4. Build subtle BGM + tactile transition-pop SFX bed
$bedWav = Join-Path $verDir "bed.wav"
$hasBed = $false
if (-not $NoAudioBed) {
  Write-Host "[4/5] Building transition-pop SFX & subtle BGM bed..."
  $prevEAP = $ErrorActionPreference; $ErrorActionPreference = "Continue"

  # Synthesize tactile 45ms transition pop
  $popWav = Join-Path $verDir "pop.wav"
  ffmpeg -y -f lavfi -i "sine=frequency=620:sample_rate=48000:duration=0.045" -af "afade=t=in:st=0:d=0.004,afade=t=out:st=0.008:d=0.037,volume=0.18" -ar 48000 -ac 2 $popWav -loglevel error
  if ($LASTEXITCODE -ne 0) { throw "Failed to generate pop.wav" }

  # Check custom BGM or synthesize subtle 80 BPM muted clock-pulse
  $bgmCustom = $null
  foreach ($cand in @((Join-Path $projPath "assets\bgm.mp3"), (Join-Path $skillResources "bgm.mp3"))) {
    if (Test-Path $cand) { $bgmCustom = $cand; break }
  }
  $baseWav = Join-Path $verDir "base_bgm.wav"
  if ($bgmCustom) {
    ffmpeg -y -stream_loop -1 -i $bgmCustom -t $durationTotal -af "volume=0.10,aresample=48000" -ac 2 -ar 48000 $baseWav -loglevel error
  } else {
    $pulseUnit = Join-Path $verDir "pulse_unit.wav"
    ffmpeg -y -f lavfi -i "sine=frequency=210:sample_rate=48000:duration=0.75" -af "afade=t=in:st=0:d=0.003,afade=t=out:st=0.005:d=0.025,volume=0.055" -ar 48000 -ac 2 $pulseUnit -loglevel error
    ffmpeg -y -stream_loop -1 -i $pulseUnit -t $durationTotal -ar 48000 -ac 2 $baseWav -loglevel error
  }
  if ($LASTEXITCODE -ne 0) { throw "Failed to build base BGM bed" }

  # Mix base BGM + transition pops at every snapshot cut
  if ($cutTimesMs.Count -gt 0) {
    $bedArgs = @("-y", "-i", $baseWav)
    $bedFilters = @()
    $bedInputs = @("[0:a]")
    for ($k = 0; $k -lt $cutTimesMs.Count; $k++) {
      $bedArgs += @("-i", $popWav)
      $idx = $k + 1
      $ms = $cutTimesMs[$k]
      $bedFilters += "[${idx}:a]adelay=${ms}|${ms}[p$idx]"
      $bedInputs += "[p$idx]"
    }
    $totalBedIn = $cutTimesMs.Count + 1
    $bedFilters += ($bedInputs -join "") + "amix=inputs=${totalBedIn}:normalize=0,aresample=48000[bed]"
    $bedArgs += @("-filter_complex", ($bedFilters -join ";"), "-map", "[bed]", "-t", "$durationTotal", "-ar", "48000", "-ac", "2", $bedWav, "-loglevel", "error")
    & ffmpeg @bedArgs
    if ($LASTEXITCODE -ne 0) { throw "Failed to mix SFX/BGM bed" }
  } else {
    Copy-Item $baseWav $bedWav -Force
  }
  $ErrorActionPreference = $prevEAP
  $hasBed = Test-Path $bedWav
}

# 5. Assemble 1080x1920 30fps MP4 + synced voiceover + SFX/BGM bed via FFmpeg
Write-Host "[5/5] Assembling $OutputName via FFmpeg..."
$ffArgs = @("-y", "-f", "concat", "-safe", "0", "-i", $concatFile)
$filterParts = @("[0:v]fps=30,scale=1080:1920,format=yuv420p[v]")
$mixInputs = @()
$inIdx = 1

for ($j = 0; $j -lt $cfg.audioClips.Count; $j++) {
  $ac = $cfg.audioClips[$j]
  $ffArgs += "-i"
  $ffArgs += (Join-Path $projPath $ac.src)
  $delayMs = [int]([math]::Round([double]$ac.start * 1000))
  $filterParts += "[${inIdx}:a]adelay=${delayMs}|${delayMs}[a$inIdx]"
  $mixInputs += "[a$inIdx]"
  $inIdx++
}

if ($hasBed) {
  $ffArgs += @("-i", $bedWav)
  $mixInputs += "[${inIdx}:a]"
  $inIdx++
}

$mixCount = $mixInputs.Count
$filterParts += ($mixInputs -join "") + "amix=inputs=${mixCount}:normalize=0,aresample=48000[a]"
$filterComplex = $filterParts -join ";"

$ffArgs += @("-filter_complex", $filterComplex, "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-t", "$durationTotal", "-movflags", "+faststart", $outMp4, "-loglevel", "error")
$prevEAP = $ErrorActionPreference; $ErrorActionPreference = "Continue"
& ffmpeg @ffArgs
$ec = $LASTEXITCODE
$ErrorActionPreference = $prevEAP
if ($ec -ne 0) { throw "FFmpeg assembly failed" }

# Extract verification thumbnails if configured
if ($cfg.thumbnails) {
  foreach ($t in $cfg.thumbnails) {
    $tOut = Join-Path $thumbDir $t.file
    ffmpeg -y -ss $t.at -i $outMp4 -frames:v 1 $tOut -loglevel error
  }
}

ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate -of default=noprint_wrappers=1 $outMp4
Write-Host "DONE -> $outMp4"
