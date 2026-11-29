$backend = Join-Path $PSScriptRoot 'code/backend'
$frontend = Join-Path $PSScriptRoot 'code/frontend'
$api = Start-Process python -ArgumentList '-m','uvicorn','main:app','--host','127.0.0.1','--port','8765' -WorkingDirectory $backend -WindowStyle Hidden -PassThru
Push-Location $frontend
try {
    npm.cmd run build
    if ($LASTEXITCODE -ne 0) { throw 'Frontend build failed.' }
    npm.cmd run preview -- --host 0.0.0.0 --port 5175 --strictPort
} finally { Pop-Location; if (!$api.HasExited) { $api.Kill() } }



