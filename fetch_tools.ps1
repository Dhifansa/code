$baseUrl = 'http://127.0.0.1:3845/mcp'

# Step 1: Initialize
$initBody = @{
    jsonrpc = "2.0"
    method = "initialize"
    params = @{
        protocolVersion = "2025-03-26"
        capabilities = @{}
        clientInfo = @{
            name = "antigravity"
            version = "1.0.0"
        }
    }
    id = 1
} | ConvertTo-Json -Depth 5

$headers = @{ 'Accept' = 'application/json, text/event-stream' }

Write-Host "Initializing..."
$initResponse = Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $initBody -Headers $headers -TimeoutSec 30
$sessionId = $null
foreach ($key in $initResponse.Headers.Keys) {
    if ($key -ieq 'Mcp-Session-Id') { $sessionId = $initResponse.Headers[$key] }
}
Write-Host "Session ID: $sessionId"

# Step 2: Send initialized notification  
$notifBody = @{ jsonrpc = "2.0"; method = "notifications/initialized" } | ConvertTo-Json -Depth 3
$notifHeaders = @{ 'Accept' = 'application/json, text/event-stream' }
if ($sessionId) { $notifHeaders['Mcp-Session-Id'] = $sessionId }
Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $notifBody -Headers $notifHeaders -TimeoutSec 10 | Out-Null

# Step 3: List available tools first
Write-Host "Listing tools..."
$listBody = @{
    jsonrpc = "2.0"
    method = "tools/list"
    id = 2
} | ConvertTo-Json -Depth 5

$listHeaders = @{ 'Accept' = 'application/json, text/event-stream' }
if ($sessionId) { $listHeaders['Mcp-Session-Id'] = $sessionId }
$listResponse = Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $listBody -Headers $listHeaders -TimeoutSec 30
Write-Host "Tools response:"
Write-Host $listResponse.Content
$listResponse.Content | Out-File -FilePath 'figma_tools_list.txt' -Encoding UTF8
Write-Host "Done"
