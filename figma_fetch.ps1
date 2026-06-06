# MCP Streamable HTTP with proper Accept headers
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

$initResponse = Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $initBody -Headers $headers -TimeoutSec 30
$sessionId = $null
foreach ($key in $initResponse.Headers.Keys) {
    if ($key -ieq 'Mcp-Session-Id') { $sessionId = $initResponse.Headers[$key] }
}

# Step 2: Send initialized notification
$notifBody = @{ jsonrpc = "2.0"; method = "notifications/initialized" } | ConvertTo-Json -Depth 3
$notifHeaders = @{ 'Accept' = 'application/json, text/event-stream' }
if ($sessionId) { $notifHeaders['Mcp-Session-Id'] = $sessionId }
Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $notifBody -Headers $notifHeaders -TimeoutSec 10 | Out-Null

# Step 3: Call get_design_context for node 598:863
$toolBody = @{
    jsonrpc = "2.0"
    method = "tools/call"
    params = @{
        name = "get_design_context"
        arguments = @{
            nodeId = "598:863"
            clientFrameworks = "react,next"
            clientLanguages = "typescript,css"
            artifactType = "WEB_PAGE_OR_APP_SCREEN"
            taskType = "CREATE_ARTIFACT"
        }
    }
    id = 2
} | ConvertTo-Json -Depth 5

$toolHeaders = @{ 'Accept' = 'application/json, text/event-stream' }
if ($sessionId) { $toolHeaders['Mcp-Session-Id'] = $sessionId }
$toolResponse = Invoke-WebRequest -Uri $baseUrl -Method Post -ContentType 'application/json' -Body $toolBody -Headers $toolHeaders -TimeoutSec 60
$toolResponse.Content | Out-File -FilePath 'figma_result.txt' -Encoding UTF8
Write-Host "Done - saved to figma_result.txt ($($toolResponse.Content.Length) chars)"
