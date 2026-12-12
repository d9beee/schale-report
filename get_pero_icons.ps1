# get_pero_icons.ps1
# Download Perorodzilla boss mechanic icons for ALL difficulties (Normal - Extreme,
# Insane, Torment, Lunatic) from the Blue Archive Wiki (Fandom) and save them into
# Icons\boss\Perorodzilla\ with the exact file names the site uses.
# The Fandom CDN serves real WebP for these files (verified: RIFF/WEBP header).
# Existing valid files are skipped. Invalid or undersized files are MOVED to
# _old\pero_icons\ first - nothing is ever deleted. Log: get_pero_icons.log.

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root    = $PSScriptRoot
$logFile = Join-Path $root 'get_pero_icons.log'
$destDir = Join-Path $root 'Icons\boss\Perorodzilla'
$oldDir  = Join-Path $root '_old\pero_icons'
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
New-Item -ItemType Directory -Force -Path $oldDir  | Out-Null

function Log($msg) {
    $line = ('{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg)
    Write-Host $line
    Add-Content -Path $logFile -Value $line -Encoding ASCII
}

function Test-Webp($path) {
    try {
        $b = [System.IO.File]::ReadAllBytes($path)
        if ($b.Length -lt 1000) { return $false }
        $h1 = [System.Text.Encoding]::ASCII.GetString($b, 0, 4)
        $h2 = [System.Text.Encoding]::ASCII.GetString($b, 8, 4)
        return (($h1 -eq 'RIFF') -and ($h2 -eq 'WEBP'))
    } catch { return $false }
}

$items = @(
    @{ File = 'SKILLICON_PEROROZILLA_EXSKILL01.webp';    Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/de/PEROROZILLA_EX-SKILL_1.png/revision/latest?cb=20211027164625' },
    @{ File = 'SKILLICON_PEROROZILLA_EXSKILL02.webp';    Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f3/PEROROZILLA_EX-SKILL_2.png/revision/latest?cb=20211027164626' },
    @{ File = 'SKILLICON_PEROROZILLA_EXSKILL03.webp';    Url = 'https://static.wikia.nocookie.net/blue-archive/images/8/89/PEROROZILLA_EX-SKILL_3.png/revision/latest?cb=20211027164627' },
    @{ File = 'SKILLICON_PEROROZILLA_EXSKILL04.webp';    Url = 'https://static.wikia.nocookie.net/blue-archive/images/a/a3/PEROROZILLA_EX-SKILL_4.png/revision/latest?cb=20211027164628' },
    @{ File = 'SKILLICON_PEROROZILLA_EXSKILL05.webp';    Url = 'https://static.wikia.nocookie.net/blue-archive/images/9/97/PEROROZILLA_EX-SKILL_5.png/revision/latest?cb=20211027164629' },
    @{ File = 'SKILLICON_PEROROZILLA_PASSIVESKILL01.webp'; Url = 'https://static.wikia.nocookie.net/blue-archive/images/f/f2/PEROROZILLA_PASSIVE_SKILL_1.png/revision/latest?cb=20260405184148' },
    @{ File = 'Perorodzilla_Icon.webp';                  Url = 'https://static.wikia.nocookie.net/blue-archive/images/c/ca/Perorodzilla_Icon.png/revision/latest?cb=20211124160136' },
    @{ File = 'Perorodzilla_Icon_2.webp';                Url = 'https://static.wikia.nocookie.net/blue-archive/images/d/d0/Perorodzilla_Icon_2.png/revision/latest?cb=20220501180706' }
)

Log '=== Perorodzilla icons: start ==='
$ok = 0; $skip = 0; $fail = 0
foreach ($it in $items) {
    $dest = Join-Path $destDir $it.File
    if (Test-Path $dest) {
        if (Test-Webp $dest) {
            Log ('SKIP (already valid): ' + $it.File)
            $skip++
            continue
        }
        $bak = Join-Path $oldDir ($it.File + '.' + (Get-Date -Format 'yyyyMMddHHmmss') + '.bak')
        Move-Item -Path $dest -Destination $bak -Force
        Log ('MOVED invalid existing file to _old: ' + $it.File)
    }
    try {
        $tmp = Join-Path $env:TEMP ('pero_' + $it.File + '.tmp')
        Invoke-WebRequest -Uri $it.Url -OutFile $tmp -UseBasicParsing -TimeoutSec 60
        if (-not (Test-Webp $tmp)) { throw 'Downloaded content is not a valid WebP file.' }
        $size = (Get-Item $tmp).Length
        Move-Item -Path $tmp -Destination $dest -Force
        Log ('OK: ' + $it.File + ' (' + $size + ' bytes)')
        $ok++
    } catch {
        Log ('FAIL: ' + $it.File + ' - ' + $_.Exception.Message)
        $fail++
    }
}
Log ('DONE. Downloaded: ' + $ok + ' | Skipped: ' + $skip + ' | Failed: ' + $fail)
Log '=== Perorodzilla icons: end ==='
