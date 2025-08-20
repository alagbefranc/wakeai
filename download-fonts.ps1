# PowerShell script to download Poppins fonts
$fontsDir = "assets\fonts"
$baseUrl = "https://github.com/google/fonts/raw/main/ofl/poppins"

# Create fonts directory if it doesn't exist
if (!(Test-Path $fontsDir)) {
    New-Item -ItemType Directory -Path $fontsDir -Force
}

# Font files to download
$fonts = @(
    "Poppins-Regular.ttf",
    "Poppins-Medium.ttf", 
    "Poppins-SemiBold.ttf",
    "Poppins-Bold.ttf"
)

Write-Host "Downloading Poppins fonts..." -ForegroundColor Green

foreach ($font in $fonts) {
    $url = "$baseUrl/$font"
    $output = "$fontsDir\$font"
    
    try {
        Write-Host "Downloading $font..." -ForegroundColor Yellow
        Invoke-WebRequest -Uri $url -OutFile $output -UseBasicParsing
        Write-Host "✓ Downloaded $font" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to download $font" -ForegroundColor Red
        Write-Host $_.Exception.Message -ForegroundColor Red
    }
}

Write-Host "`nFont download complete!" -ForegroundColor Green
Write-Host "Fonts saved to: $fontsDir" -ForegroundColor Cyan
