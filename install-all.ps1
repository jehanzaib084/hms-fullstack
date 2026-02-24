Write-Host "Installing dependencies for CureFlow"

Push-Location backend
Write-Host "Installing backend..."
npm install
Pop-Location

Push-Location frontend
Write-Host "Installing frontend..."
npm install
Pop-Location

Push-Location admin
Write-Host "Installing admin..."
npm install
Pop-Location

Write-Host "All dependencies installed.\n"

Write-Host "Next: create backend\\.env from backend\\.env.example and fill secrets. Then run:\n"
Write-Host "cd backend; npm run server"
Write-Host "cd frontend; npm run dev"
Write-Host "cd admin; npm run dev"
