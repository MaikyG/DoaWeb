# ============================================================
# TESTES DE API - DoaWeb
# Use este script para testar a API via PowerShell
# ============================================================

$baseUrl = "http://localhost:3000/api"

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   TESTANDO API - ONG RAIZES DO BEM" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Health Check
Write-Host "[1] Health Check" -ForegroundColor Yellow
Write-Host "GET $baseUrl/health" -ForegroundColor Gray
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/health" -Method Get
    Write-Host ($response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10) -ForegroundColor Green
} catch {
    Write-Host "❌ Erro: $_" -ForegroundColor Red
}
Write-Host ""

# 2. Listar Projetos
Write-Host "[2] Listar Projetos" -ForegroundColor Yellow
Write-Host "GET $baseUrl/projetos" -ForegroundColor Gray
try {
    $response = Invoke-WebRequest -Uri "$baseUrl/projetos" -Method Get
    $data = $response.Content | ConvertFrom-Json
    Write-Host "✅ Total de projetos: $($data.total)" -ForegroundColor Green
    $data.projetos | Select-Object -First 2 | ForEach-Object {
        Write-Host "  • $($_.nome)" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ Erro: $_" -ForegroundColor Red
}
Write-Host ""

# 3. Login
Write-Host "[3] Login com usuário de teste" -ForegroundColor Yellow
Write-Host "POST $baseUrl/auth/login" -ForegroundColor Gray
try {
    $body = @{
        email = "maria@email.com"
        senha = "teste123"
    } | ConvertTo-Json
    
    $response = Invoke-WebRequest -Uri "$baseUrl/auth/login" -Method Post -Body $body -ContentType "application/json"
    $data = $response.Content | ConvertFrom-Json
    
    if ($data.success) {
        Write-Host "✅ Login bem-sucedido!" -ForegroundColor Green
        Write-Host "   Usuário: $($data.user.nome)" -ForegroundColor Cyan
        Write-Host "   Token: $($data.token.Substring(0, 50))..." -ForegroundColor Cyan
        
        # Guardar token para próximas requisições
        $script:token = $data.token
        
        # 4. Listar minhas doações
        Write-Host ""
        Write-Host "[4] Minhas Doações" -ForegroundColor Yellow
        Write-Host "GET $baseUrl/doacoes/minhas" -ForegroundColor Gray
        try {
            $headers = @{ "Authorization" = "Bearer $script:token" }
            $response = Invoke-WebRequest -Uri "$baseUrl/doacoes/minhas" -Method Get -Headers $headers
            $doacoes = $response.Content | ConvertFrom-Json
            Write-Host "✅ Total de doações: $($doacoes.total)" -ForegroundColor Green
            if ($doacoes.total -gt 0) {
                $doacoes.doacoes | Select-Object -First 3 | ForEach-Object {
                    Write-Host "  • Projeto: $($_.projeto_nome) - R$ $($_.valor)" -ForegroundColor Cyan
                }
            }
        } catch {
            Write-Host "❌ Erro: $_" -ForegroundColor Red
        }
    }
} catch {
    Write-Host "❌ Erro de autenticação: $_" -ForegroundColor Red
}
Write-Host ""

# 5. Enviar Contato
Write-Host "[5] Enviar Mensagem de Contato" -ForegroundColor Yellow
Write-Host "POST $baseUrl/contato" -ForegroundColor Gray
try {
    $body = @{
        nome = "Teste"
        email = "teste@example.com"
        telefone = "11987654321"
        assunto = "Teste da API"
        mensagem = "Esta é uma mensagem de teste"
    } | ConvertTo-Json
    
    $response = Invoke-WebRequest -Uri "$baseUrl/contato" -Method Post -Body $body -ContentType "application/json"
    $data = $response.Content | ConvertFrom-Json
    
    if ($data.success) {
        Write-Host "✅ Mensagem enviada com sucesso!" -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Erro: $_" -ForegroundColor Red
}
Write-Host ""

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   TESTES CONCLUÍDOS" -ForegroundColor Green
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Para testes mais completos:" -ForegroundColor Yellow
Write-Host "  1. Use REST Client no VS Code (arquivo: test-api.http)" -ForegroundColor White
Write-Host "  2. Use Postman ou Insomnia" -ForegroundColor White
Write-Host "  3. Use o arquivo batch: test-api.bat" -ForegroundColor White
Write-Host ""
