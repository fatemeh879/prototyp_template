@echo off
curl -X POST "https://connect.visma.com/connect/token" ^
  -H "Content-Type: application/x-www-form-urlencoded" ^
  -d "grant_type=client_credentials&client_id=isv_one_business_ab_litium_test&client_secret=HoN0Ikx38xE1A6xSAUOr43J2Nx047L37im40A6iz7lynPDuCuLEmOlckdR60QcoP&scope=salesorder_api:read salesorder_api:write offline_access&tenant_id=d7d43f29-03a0-11ef-8057-025417856183" ^
  -o token.json
