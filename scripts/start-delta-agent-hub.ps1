Set-Location "H:\VS Studio\delta"
Start-Process powershell -ArgumentList "-NoExit -Command npm start"
Start-Process "http://localhost:4173"
