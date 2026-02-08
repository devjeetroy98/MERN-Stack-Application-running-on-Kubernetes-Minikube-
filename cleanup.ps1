Write-Host "Do you want to clean up the cluster? (y/n)" -ForegroundColor Red
$cleanupResponse = Read-Host
if ($cleanupResponse -eq "y") {
    Write-Host "Cleaning up the cluster..." -ForegroundColor Green
    kubectl delete deployments --all
    kubectl delete services frontend-service backend-service
    Write-Host "All deployments and services have been deleted." -ForegroundColor Green

    Write-Host "Removing local images from Minikube..." -ForegroundColor Green
    minikube image rm docker.io/library/k8project-frontend:latest
    minikube image rm docker.io/library/k8project-backend:latest
    Write-Host "Local images removed from Minikube." -ForegroundColor Green
    
    Write-Host "Cluster cleanup completed." -ForegroundColor Green
} else {
    Write-Host "Cluster cleanup skipped." -ForegroundColor Yellow
}