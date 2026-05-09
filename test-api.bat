@REM ============================================================
@REM TESTES DE API - DOAWEB
@REM Execute este arquivo para testar os endpoints
@REM ============================================================

@ECHO OFF
SETLOCAL ENABLEDELAYEDEXPANSION

SET BASE_URL=http://localhost:3000/api

ECHO.
ECHO ============================================================
ECHO    TESTANDO API - ONG RAIZES DO BEM
ECHO ============================================================
ECHO.

REM Health Check
ECHO [1] Health Check
ECHO.
curl -s %BASE_URL%/health | findstr /i success
ECHO.
ECHO.

REM Cadastro de novo usuário
ECHO [2] Cadastro de novo usuário
ECHO.
curl -X POST %BASE_URL%/auth/cadastro ^
  -H "Content-Type: application/json" ^
  -d "{\"nome\":\"João Silva\",\"email\":\"joao@teste.com\",\"senha\":\"senha123\",\"telefone\":\"11987654321\"}"
ECHO.
ECHO.

REM Login
ECHO [3] Login com usuário de teste
ECHO.
FOR /F "tokens=*" %%A IN ('curl -s -X POST %BASE_URL%/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"maria@email.com\",\"senha\":\"teste123\"}" ^
  ^| findstr /i token') DO SET TOKEN=%%A

ECHO %TOKEN%
ECHO.
ECHO.

REM Listar projetos
ECHO [4] Listar projetos
ECHO.
curl -s %BASE_URL%/projetos
ECHO.
ECHO.

REM Enviar mensagem de contato
ECHO [5] Enviar mensagem de contato
ECHO.
curl -X POST %BASE_URL%/contato ^
  -H "Content-Type: application/json" ^
  -d "{\"nome\":\"João\",\"email\":\"joao@email.com\",\"telefone\":\"11987654321\",\"assunto\":\"Informações\",\"mensagem\":\"Gostaria de mais informações sobre os projetos\"}"
ECHO.
ECHO.

ECHO ============================================================
ECHO    TESTES CONCLUÍDOS
ECHO ============================================================
ECHO.
ECHO Para testes mais completos, use Postman ou Insomnia
ECHO URL: http://localhost:3000
ECHO.
PAUSE
