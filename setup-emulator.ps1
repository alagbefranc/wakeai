# PowerShell script to set up Android development environment for WakeAI
Write-Host "Setting up Android development environment for WakeAI..." -ForegroundColor Green

# Check if Android Studio is installed
$androidStudioPath = "C:\Program Files\Android\Android Studio\bin\studio64.exe"
if (Test-Path $androidStudioPath) {
    Write-Host "✓ Android Studio found" -ForegroundColor Green
} else {
    Write-Host "✗ Android Studio not found" -ForegroundColor Red
    Write-Host "Please install Android Studio from: https://developer.android.com/studio" -ForegroundColor Yellow
    Start-Process "https://developer.android.com/studio"
    exit
}

# Check for Android SDK
$sdkPath = "$env:LOCALAPPDATA\Android\Sdk"
if (Test-Path $sdkPath) {
    Write-Host "✓ Android SDK found at: $sdkPath" -ForegroundColor Green
    
    # Set environment variables
    $env:ANDROID_HOME = $sdkPath
    $env:PATH += ";$sdkPath\platform-tools;$sdkPath\tools;$sdkPath\tools\bin"
    
    Write-Host "Environment variables set:" -ForegroundColor Cyan
    Write-Host "ANDROID_HOME = $env:ANDROID_HOME" -ForegroundColor Cyan
    
} else {
    Write-Host "✗ Android SDK not found" -ForegroundColor Red
    Write-Host "Please install Android SDK through Android Studio" -ForegroundColor Yellow
}

# Check for Java
try {
    $javaVersion = java -version 2>&1 | Select-String "version"
    Write-Host "✓ Java found: $javaVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Java not found" -ForegroundColor Red
    Write-Host "Please install Java JDK 11 or higher" -ForegroundColor Yellow
}

Write-Host "`nNext steps:" -ForegroundColor Yellow
Write-Host "1. Open Android Studio" -ForegroundColor White
Write-Host "2. Go to Tools > AVD Manager" -ForegroundColor White
Write-Host "3. Create a new Virtual Device" -ForegroundColor White
Write-Host "4. Start the emulator" -ForegroundColor White
Write-Host "5. Run: npx expo run:android" -ForegroundColor White
