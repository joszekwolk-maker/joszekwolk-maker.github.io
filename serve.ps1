# Serves this folder at http://localhost:8080 for testing. Press Ctrl+C to stop.
param([int]$Port = 8080)
$root = [IO.Path]::GetFullPath($PSScriptRoot)
$types = @{ '.html'='text/html; charset=utf-8'; '.css'='text/css'; '.js'='text/javascript'; '.svg'='image/svg+xml'; '.jpg'='image/jpeg'; '.png'='image/png'; '.webp'='image/webp'; '.xml'='application/xml'; '.txt'='text/plain' }
$server = New-Object Net.HttpListener
$server.Prefixes.Add("http://localhost:$Port/")
$server.Start()
Write-Host "Open http://localhost:$Port"
try {
  while ($true) {
    $wait = $server.GetContextAsync()
    while (-not $wait.Wait(300)) { }
    $c = $wait.Result
    try {
      $path = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
      $file = [IO.Path]::GetFullPath((Join-Path $root $path))
      if (Test-Path -LiteralPath $file -PathType Container) { $file = Join-Path $file 'index.html' }
      $type = $types[[IO.Path]::GetExtension($file).ToLower()]
      $inside = $file.StartsWith($root + '\', [StringComparison]::OrdinalIgnoreCase)
      if ($inside -and $type -and (Test-Path -LiteralPath $file -PathType Leaf)) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $c.Response.ContentType = $type
        $c.Response.Headers.Add('Cache-Control', 'no-store')
        $c.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $c.Response.StatusCode = 404 }
    } catch { Write-Host $_ } finally { try { $c.Response.Close() } catch { } }
  }
} finally { $server.Stop() }
