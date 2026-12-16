$ErrorActionPreference = 'Stop'
$root = 'C:\Users\Administrator\Doubao\chats\2026-12-14\new-chat-1\dawnui'
$src = Join-Path $root 'src12'
$out = Join-Path $root 'UI component library\12\components'
New-Item -ItemType Directory -Force -Path $out | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $src 'zips') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $src 'raw') | Out-Null

$repos = @(
  'ButtonHoverStyles','ButtonStylesInspiration','CreativeButtons','MagneticButtons','ParticleEffectsButtons',
  'ProgressButtonStyles','CircularProgressButton','ButtonComponentMorph','IconHoverEffects','LineHoverStyles',
  'InlineAnchorStyles','CreativeLinkEffects','DistortedLinkEffects','DirectionAwareHoverEffect','HoverEffectIdeas',
  'HoverGrid','CaptionHoverEffects','TiltHoverEffects','ImageTiltEffect','LookbookHoverEffects',
  'MenuHoverEffects','TooltipStylesInspiration','TooltipAnimations','NotificationStyles','ModalWindowEffects',
  'DialogEffects','FullscreenOverlayStyles','TextInputEffects','SelectInspiration','AnimatedBorderMenus',
  'ExpandingSearchBar','MorphingSearch','GridLoadingEffects','GridLoadingAnimations','PageLoadingEffects',
  'ElasticProgress','CSSProgress','DotNavigationStyles','NavigationIndicators','SliderPagination',
  'ArrowNavigationStyles','AnimatedMenuIcon','ExpandingRoundedMenu','OffCanvasMenuEffects','MultiLevelPushMenu',
  'SidebarTransitions','TextStylesHoverEffects','LineTextHoverAnimations','CSSGlitchEffect','TextDistortionEffects',
  'TypeShuffleAnimation','ScatteredPolaroidsGallery','CardStackEffects','ProximityFeedback','SwatchBook',
  'PricingTablesInspiration','PasswordStrengthVisualization','MinimalForm','StackMotionHoverEffects','RepetitionHoverEffect'
)

$branches = @{}
foreach ($line in Get-Content -LiteralPath (Join-Path $root 'src12-repos.txt')) {
  $p = $line -split '\|'
  if ($p.Count -ge 2) { $branches[$p[0]] = $p[1] }
}

$ok = @(); $fail = @()
foreach ($n in $repos) {
  $b = $branches[$n]
  if (-not $b) { $fail += "$n (no branch)"; continue }
  $zip = Join-Path $src "zips\$n.zip"
  $dest = Join-Path $out $n
  if (Test-Path -LiteralPath $dest) { $ok += $n; continue }
  try {
    if (-not (Test-Path -LiteralPath $zip)) {
      Invoke-WebRequest -Uri "https://codeload.github.com/codrops/$n/zip/refs/heads/$b" -OutFile $zip -UseBasicParsing -TimeoutSec 180
    }
    $tmp = Join-Path $src "raw\$n"
    if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force }
    Expand-Archive -LiteralPath $zip -DestinationPath $tmp -Force
    $inner = Get-ChildItem -LiteralPath $tmp -Directory | Select-Object -First 1
    if (-not $inner) { $fail += "$n (empty)"; continue }
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Copy-Item -Path (Join-Path $inner.FullName '*') -Destination $dest -Recurse -Force
    # 清理无用文件
    Get-ChildItem -Recurse -File -LiteralPath $dest | Where-Object {
      $_.Name -match '^(README|readme|LICENSE|license|\.gitignore|\.gitattributes|\.editorconfig)' -or
      $_.Name -match '^\.git'
    } | Remove-Item -Force -ErrorAction SilentlyContinue
    foreach ($fa in @('fonts\font-awesome-4.2.0','fonts\font-awesome-4.5.0','fonts\font-awesome')) {
      $p2 = Join-Path $dest $fa
      if (Test-Path -LiteralPath $p2) { Remove-Item -LiteralPath $p2 -Recurse -Force }
    }
    $hasIndex = Test-Path -LiteralPath (Join-Path $dest 'index.html')
    if (-not $hasIndex) { $fail += "$n (no index)"; continue }
    $ok += $n
    Write-Output ("ok " + $n + " files=" + (Get-ChildItem -Recurse -File -LiteralPath $dest).Count)
  } catch {
    $fail += "$n :: " + $_.Exception.Message.Substring(0, [Math]::Min(60, $_.Exception.Message.Length))
  }
}
Write-Output ("DONE ok=" + $ok.Count + " fail=" + $fail.Count)
$fail | ForEach-Object { Write-Output ("FAIL " + $_) }
$total = (Get-ChildItem -Recurse -File -LiteralPath $out).Count
$size = [math]::Round(((Get-ChildItem -Recurse -File -LiteralPath $out | Measure-Object Length -Sum).Sum / 1MB), 1)
Write-Output ("total files=" + $total + " size=" + $size + "MB")
