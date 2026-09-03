# Image Enhancement Script for Homeowner Relief Network
# This script helps you enhance images using various methods

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Image Enhancement Helper Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

$publicFolder = ".\public"
$images = @(
    @{Name="web4.webp"; Current="21 KB"; Usage="Hero background"},
    @{Name="website3.jpg"; Current="40 KB"; Usage="Stay section"}
)

Write-Host "Current Images:" -ForegroundColor Yellow
Write-Host ""
foreach ($img in $images) {
    Write-Host "  ✓ $($img.Name)" -ForegroundColor Green
    Write-Host "    Size: $($img.Current)" -ForegroundColor Gray
    Write-Host "    Used in: $($img.Usage)" -ForegroundColor Gray
    Write-Host ""
}

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Enhancement Options:" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Open Let's Enhance website (Recommended)" -ForegroundColor White
Write-Host "   - No installation needed" -ForegroundColor Gray
Write-Host "   - Best quality results" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Open Upscale.media (Free, no signup)" -ForegroundColor White
Write-Host "   - Instant access" -ForegroundColor Gray
Write-Host "   - Good results" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Download Upscayl desktop app" -ForegroundColor White
Write-Host "   - Offline processing" -ForegroundColor Gray
Write-Host "   - Batch processing" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open public folder" -ForegroundColor White
Write-Host "   - View current images" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Exit" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-5)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Opening Let's Enhance..." -ForegroundColor Green
        Start-Process "https://letsenhance.io/"
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Yellow
        Write-Host "1. Upload $($images[0].Name) and $($images[1].Name) from the 'public' folder"
        Write-Host "2. Select '4x upscale' option"
        Write-Host "3. Download enhanced versions"
        Write-Host "4. Replace the original files in the 'public' folder"
    }
    "2" {
        Write-Host ""
        Write-Host "Opening Upscale.media..." -ForegroundColor Green
        Start-Process "https://upscale.media/"
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Yellow
        Write-Host "1. Upload $($images[0].Name) and $($images[1].Name) from the 'public' folder"
        Write-Host "2. Choose enhancement settings"
        Write-Host "3. Download results"
        Write-Host "4. Replace the original files in the 'public' folder"
    }
    "3" {
        Write-Host ""
        Write-Host "Opening Upscayl GitHub releases..." -ForegroundColor Green
        Start-Process "https://github.com/upscayl/upscayl/releases"
        Write-Host ""
        Write-Host "Instructions:" -ForegroundColor Yellow
        Write-Host "1. Download the Windows version"
        Write-Host "2. Install and run Upscayl"
        Write-Host "3. Load images from 'public' folder"
        Write-Host "4. Select 4x scale with Real-ESRGAN model"
        Write-Host "5. Process and save back to 'public' folder"
    }
    "4" {
        Write-Host ""
        Write-Host "Opening public folder..." -ForegroundColor Green
        Invoke-Item $publicFolder
    }
    "5" {
        Write-Host ""
        Write-Host "Exiting..." -ForegroundColor Yellow
        exit
    }
    default {
        Write-Host ""
        Write-Host "Invalid choice. Exiting..." -ForegroundColor Red
        exit
    }
}

Write-Host ""
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "After enhancing your images:" -ForegroundColor Yellow
Write-Host "1. Save enhanced images to: $publicFolder" -ForegroundColor White
Write-Host "2. Keep the same filenames" -ForegroundColor White
Write-Host "3. Run 'npm run dev' to preview" -ForegroundColor White
Write-Host ""
Write-Host "Expected file sizes after enhancement:" -ForegroundColor Green
Write-Host "  • web4.webp: ~200-400 KB" -ForegroundColor Gray
Write-Host "  • website3.jpg: ~300-600 KB" -ForegroundColor Gray
Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
