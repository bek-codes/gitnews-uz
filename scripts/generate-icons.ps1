# GitHub Yangiliklari — PWA ikonlarini generatsiya qilish.
# Ishlatish: powershell -ExecutionPolicy Bypass -File scripts/generate-icons.ps1
param(
  [string]$OutDir = (Join-Path $PSScriptRoot "..\public\icons")
)

Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = "Stop"
$outPath = [System.IO.Path]::GetFullPath($OutDir)
[System.IO.Directory]::CreateDirectory($outPath) | Out-Null

function New-RoundedPath {
  param(
    [System.Drawing.RectangleF]$Rect,
    [float]$Radius
  )

  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $diameter = $Radius * 2
  $arc = [System.Drawing.RectangleF]::new($Rect.X, $Rect.Y, $diameter, $diameter)
  $path.AddArc($arc, 180, 90)
  $arc.X = $Rect.Right - $diameter
  $path.AddArc($arc, 270, 90)
  $arc.Y = $Rect.Bottom - $diameter
  $path.AddArc($arc, 0, 90)
  $arc.X = $Rect.Left
  $path.AddArc($arc, 90, 90)
  $path.CloseFigure()
  return $path
}

function New-AppIcon {
  param(
    [int]$Size,
    [string]$FilePath,
    [switch]$Maskable,
    [switch]$FullBleed
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.Clear([System.Drawing.Color]::Transparent)

  $radius = if ($FullBleed -or $Maskable) { 0.0 } else { [float]($Size * 0.22) }
  $rect = [System.Drawing.RectangleF]::new(0, 0, $Size, $Size)

  if ($radius -gt 0) {
    $shape = New-RoundedPath -Rect $rect -Radius $radius
  } else {
    $shape = New-Object System.Drawing.Drawing2D.GraphicsPath
    $shape.AddRectangle($rect)
  }

  $start = [System.Drawing.Color]::FromArgb(255, 9, 16, 30)
  $finish = [System.Drawing.Color]::FromArgb(255, 17, 40, 48)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $start, $finish, 55.0)
  $graphics.FillPath($brush, $shape)

  # Nozik ichki chegara
  $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(55, 255, 255, 255), [float]([Math]::Max(1, $Size * 0.006)))
  $graphics.DrawPath($borderPen, $shape)

  # Monogram: oq "G" + yashil "Y"
  $fontSize = if ($Maskable) { $Size * 0.30 } else { $Size * 0.35 }
  $font = New-Object System.Drawing.Font("Segoe UI", [float]$fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $format = [System.Drawing.StringFormat]::GenericTypographic
  $format.FormatFlags = $format.FormatFlags -bor [System.Drawing.StringFormatFlags]::NoClip

  $letterG = $graphics.MeasureString("G", $font, [System.Drawing.PointF]::new(0, 0), $format)
  $letterY = $graphics.MeasureString("Y", $font, [System.Drawing.PointF]::new(0, 0), $format)
  $gap = [float]($Size * 0.005)
  $totalWidth = $letterG.Width + $gap + $letterY.Width
  $textHeight = [Math]::Max($letterG.Height, $letterY.Height)
  $x = [float](($Size - $totalWidth) / 2)
  $y = [float](($Size - $textHeight) / 2 - $Size * 0.035)

  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 250, 252))
  $greenBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))
  $graphics.DrawString("G", $font, $whiteBrush, [System.Drawing.PointF]::new($x, $y), $format)
  $graphics.DrawString("Y", $font, $greenBrush, [System.Drawing.PointF]::new([float]($x + $letterG.Width + $gap), $y), $format)

  # Monogram ostidagi yashil aksent chiziq
  $barWidth = [float]($Size * 0.20)
  $barHeight = [float]($Size * 0.032)
  $barX = [float](($Size - $barWidth) / 2)
  $barY = [float]($Size * 0.73)
  $barRect = [System.Drawing.RectangleF]::new($barX, $barY, $barWidth, $barHeight)
  $barPath = New-RoundedPath -Rect $barRect -Radius ([float]($barHeight / 2))
  $graphics.FillPath($greenBrush, $barPath)

  $bitmap.Save($FilePath, [System.Drawing.Imaging.ImageFormat]::Png)

  $barPath.Dispose()
  $greenBrush.Dispose()
  $whiteBrush.Dispose()
  $font.Dispose()
  $borderPen.Dispose()
  $brush.Dispose()
  $shape.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

New-AppIcon -Size 192 -FilePath (Join-Path $outPath "icon-192.png")
New-AppIcon -Size 512 -FilePath (Join-Path $outPath "icon-512.png")
New-AppIcon -Size 512 -FilePath (Join-Path $outPath "maskable-512.png") -Maskable
New-AppIcon -Size 180 -FilePath (Join-Path $outPath "apple-touch-icon.png") -FullBleed

$appIconDir = Join-Path $PSScriptRoot "..\src\app"
[System.IO.Directory]::CreateDirectory($appIconDir) | Out-Null
New-AppIcon -Size 256 -FilePath (Join-Path $appIconDir "icon.png") -FullBleed

Write-Host "Ikonlar tayyor: $outPath"
