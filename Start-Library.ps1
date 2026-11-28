$backend = Join-Path $PSScriptRoot 'code/backend'
$frontend = Join-Path $PSScriptRoot 'code/frontend'
$api = Start-Process python -ArgumentList '-m','uvicorn','main:app','--host','127.0.0.1','--port','8765' -WorkingDirectory $backend -WindowStyle Hidden -PassThru
Push-Location $frontend
try { npm run dev -- --port 5175 } finally { Pop-Location; if (!$api.HasExited) { $api.Kill() } }


