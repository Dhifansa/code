$content = Get-Content 'figma_screenshot_598_1544.txt' -Raw
$dataLine = ($content -split "`ndata: ")[1]
$parsed = $dataLine | ConvertFrom-Json
$imgData = $parsed.result.content[0].data
[System.IO.File]::WriteAllBytes("$PSScriptRoot\figma_screenshot_598_1544.png", [System.Convert]::FromBase64String($imgData))
Write-Host "Screenshot saved as PNG"
