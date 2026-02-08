Write-Host "Starting deployment process..." -ForegroundColor Green

Write-Host "Building Frontend & Backend Images" -ForegroundColor Green
docker compose build

Write-Host "Loading images into Minikube" -ForegroundColor Green
minikube image load k8project-backend:latest
minikube image load k8project-frontend:latest

Write-Host "Backend Pods Deployment" -ForegroundColor Green
kubectl apply -f k8/deployments/backend-deployment.yml

Write-Host "Backend Service Deployment" -ForegroundColor Green
kubectl apply -f k8/services/backend-service.yml

Write-Host "Frontend Pods Deployment" -ForegroundColor Green
kubectl apply -f k8/deployments/frontend-deployment.yml

Write-Host "Frontend Service Deployment" -ForegroundColor Green
kubectl apply -f k8/services/frontend-service.yml

Write-Host "Deployment process completed." -ForegroundColor Green

Write-Host "You can access the frontend service using the following command:" -ForegroundColor Green
Write-Host "minikube service frontend-service --url" -ForegroundColor Yellow