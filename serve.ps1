$http = New-Object System.Net.HttpListener
$http.Prefixes.Add("http://localhost:8085/")
$http.Start()
Write-Host "Server running at http://localhost:8085/"

while ($http.IsListening) {
    $context = $http.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $localPath = $request.Url.LocalPath
    if ($localPath.EndsWith("/")) { $localPath += "index.html" }
    
    $filePath = Join-Path $PSScriptRoot ($localPath.TrimStart('/').Replace('/', '\'))
    
    if (Test-Path $filePath -PathType Leaf) {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        
        if ($filePath.EndsWith(".html")) { $response.ContentType = "text/html; charset=utf-8" }
        elseif ($filePath.EndsWith(".css")) { $response.ContentType = "text/css" }
        elseif ($filePath.EndsWith(".js")) { $response.ContentType = "text/javascript" }
        elseif ($filePath.EndsWith(".svg")) { $response.ContentType = "image/svg+xml" }
        elseif ($filePath.EndsWith(".png")) { $response.ContentType = "image/png" }
        elseif ($filePath.EndsWith(".jpg")) { $response.ContentType = "image/jpeg" }
        elseif ($filePath.EndsWith(".webp")) { $response.ContentType = "image/webp" }
        elseif ($filePath.EndsWith(".woff2")) { $response.ContentType = "font/woff2" }
        
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $response.StatusCode = 404
        $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $response.ContentLength64 = $buffer.Length
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    $response.Close()
}
