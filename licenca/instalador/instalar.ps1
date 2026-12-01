# Instalador do Coffee OS para Windows. Uso (PowerShell): irm <endereco>/instalar.ps1 | iex
& {
  $ErrorActionPreference = 'Stop'
  $api = '__API__'
  $pasta = Join-Path $HOME '.coffee-os'
  New-Item -ItemType Directory -Force -Path $pasta | Out-Null
  $arqChave = Join-Path $pasta 'chave'
  $arqMaquina = Join-Path $pasta 'maquina'
  if (-not (Test-Path $arqMaquina)) { [guid]::NewGuid().ToString() | Set-Content -NoNewline $arqMaquina }
  $maquina = (Get-Content $arqMaquina -Raw).Trim()

  $chave = $env:COFFEE_CHAVE
  if (-not $chave -and (Test-Path $arqChave)) { $chave = (Get-Content $arqChave -Raw).Trim() }
  if (-not $chave) { $chave = Read-Host 'Cole sua chave do Coffee OS (ela veio no e-mail da compra)' }
  $chave = $chave.Trim().ToUpper()

  Write-Host 'Conferindo a chave...'
  try {
    $corpo = @{ chave = $chave; maquina = $maquina } | ConvertTo-Json
    $r = Invoke-RestMethod -Method Post -Uri $api -ContentType 'application/json' -Body $corpo
  } catch {
    $msg = $null
    try { $msg = ($_.ErrorDetails.Message | ConvertFrom-Json).mensagem } catch {}
    if (-not $msg) { $msg = 'Nao consegui falar com o servidor. Confira a internet e tente de novo.' }
    Write-Host $msg -ForegroundColor Red
    return
  }
  $chave | Set-Content -NoNewline $arqChave

  Write-Host "Baixando o Coffee OS $($r.versao)..."
  $zip = Join-Path $env:TEMP 'coffee-os.zip'
  Invoke-WebRequest -Uri $r.url -OutFile $zip -UseBasicParsing
  $plugin = Join-Path $pasta 'plugin'
  if (Test-Path $plugin) { Remove-Item -Recurse -Force $plugin }
  Expand-Archive -Path $zip -DestinationPath $plugin
  Remove-Item $zip

  $ErrorActionPreference = 'Continue'
  $ok = $false
  if (Get-Command claude -ErrorAction SilentlyContinue) {
    & claude plugin marketplace add $plugin *> $null
    & claude plugin marketplace update coffee-os *> $null
    & claude plugin install coffee@coffee-os *> $null
    $ok = ($LASTEXITCODE -eq 0)
  }
  Write-Host ''
  if ($ok) {
    Write-Host "Coffee OS $($r.versao) instalado." -ForegroundColor Green
  } else {
    Write-Host 'Arquivos prontos. Falta ligar no Claude Code: abra o Claude Code e digite:' -ForegroundColor Yellow
    Write-Host "  /plugin marketplace add $plugin"
    Write-Host '  /plugin install coffee@coffee-os'
  }
  Write-Host 'Depois, numa pasta com o nome do seu negocio, digite /coffee:instalar no Claude Code.'
  Write-Host 'Para atualizar no futuro, rode este mesmo comando de novo.'
}
