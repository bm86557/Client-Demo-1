# Backup Original Images
# Run this script before enhancing images to keep originals safe

$publicFolder = ".\public"
$backupFolder = ".\public\originals-backup"

Write-Host "Creating backup of original images..." -ForegroundColor Cyan

# Create backup folder if it does not exist
if (-not (Test-Path $backupFolder)) {
    New-Item -ItemType Directory -Path $backupFolder -Force | Out-Null
    Write-Host "Created backup folder" -ForegroundColor Green
}

# Backup images
$imagesToBackup = @("web4.webp", "website3.jpg")

foreach ($image in $imagesToBackup) {
    $sourcePath = Join-Path $publicFolder $image
    $destPath = Join-Path $backupFolder $image
    
    if (Test-Path $sourcePath) {
        Copy-Item $sourcePath $destPath -Force
        Write-Host "Backed up: $image" -ForegroundColor Green
    } else {
        Write-Host "Not found: $image" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Backup complete! Originals saved to:" -ForegroundColor Cyan
Write-Host "$backupFolder" -ForegroundColor Yellow
Write-Host ""
Write-Host "You can now safely enhance your images." -ForegroundColor Green
Write-Host "To restore originals, copy files back from the backup folder." -ForegroundColor Gray
