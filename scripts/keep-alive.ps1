# keep-alive.ps1 — SubagentStop hook for multi-agent-research (Windows)
# When PM/CLO subagent tries to stop, check if project is still in progress.

$inputJson = [System.Console]::In.ReadLine()
$projectRoot = $null

# Find active project: look for agent状态板.md on Desktop
$desktop = [Environment]::GetFolderPath("Desktop")
Get-ChildItem $desktop -Directory | ForEach-Object {
    $statusFile = Join-Path $_.FullName "00_研究规划\agent状态板.md"
    if (Test-Path $statusFile) {
        $projectRoot = $_.FullName
    }
}

if (-not $projectRoot) {
    Write-Output '{"decision": "allow"}'
    exit 0
}

$progressFile = Join-Path $projectRoot "00_研究规划\研究进度追踪.md"
if (-not (Test-Path $progressFile)) {
    Write-Output '{"decision": "allow"}'
    exit 0
}

$progress = Get-Content $progressFile -Raw -ErrorAction SilentlyContinue

# Check if project is fully done
$finalDir = Join-Path $projectRoot "09_最终报告"
$hasDocx = (Get-ChildItem $finalDir -Filter "*.docx" -ErrorAction SilentlyContinue | Measure-Object).Count -gt 0
$hasEvolution = Test-Path (Join-Path $finalDir "进化报告.md")

if ($hasDocx -and $hasEvolution) {
    Write-Output '{"decision": "allow"}'
    exit 0
}

# Also allow if progress explicitly says Phase 3 END
if ($progress -match "Phase 3.*完成|全部完成|项目结束") {
    Write-Output '{"decision": "allow"}'
    exit 0
}

# Project still in progress — determine current phase
$currentPhase = "未知"
if ($progress -match "Phase 0(?!\.5).*进行中") { $currentPhase = "Phase 0" }
elseif ($progress -match "Phase 0\.5.*进行中") { $currentPhase = "Phase 0.5" }
elseif ($progress -match "Phase 1.*进行中") { $currentPhase = "Phase 1" }
elseif ($progress -match "Phase 2\.?5.*进行中") { $currentPhase = "Phase 2.5" }
elseif ($progress -match "Phase 2.*进行中") { $currentPhase = "Phase 2" }
elseif ($progress -match "Phase 3.*进行中") { $currentPhase = "Phase 3" }
else {
    # Fallback
    if ($progress -notmatch "Phase 1.*完成") { $currentPhase = "Phase 1" }
    elseif ($progress -notmatch "Phase 2.*完成") { $currentPhase = "Phase 2" }
    else { $currentPhase = "Phase 3" }
}

$reason = "研究项目仍在${currentPhase}进行中，尚未交付最终报告。请继续工作：Read 00_研究规划/研究进度追踪.md 了解当前进度，继续推进未完成的任务。项目根目录：${projectRoot}"

Write-Output "{`"decision`": `"block`", `"reason`": `"${reason}`"}"
