Write-Host "Delete all deployments"
kubectl delete deployments --all

Write-Host "Delete all services"
kubectl delete services frontend-service backend-service