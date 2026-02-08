Write-Host "Starting deployment process..." -ForegroundColor Green

Write-Host "Building Frontend & Backend Images" -ForegroundColor Green
docker compose build

Write-Host "Check if images by these names exists in minikube and delete it if it does" -ForegroundColor Green
$backendImageExists = minikube image list | Select-String "k8project-backend:latest"
if ($backendImageExists) {
    minikube image delete k8project-backend:latest
}
$frontendImageExists = minikube image list | Select-String "k8project-frontend:latest"
if ($frontendImageExists) {
    minikube image delete k8project-frontend:latest
}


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