# Employee Management System – Kubernetes Deployment

## 1. Project Overview

The Employee Management System is a Java Spring Boot application with a MySQL database. The application is containerized using Docker and deployed locally on Kubernetes using Minikube.

This deployment demonstrates container orchestration, service communication, persistent storage, configuration management, and application troubleshooting.

## 2. Architecture

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Java 21, Spring Boot
- **Database:** MySQL 8.0
- **Containerization:** Docker
- **Orchestration:** Kubernetes
- **Local Kubernetes Cluster:** Minikube

### Kubernetes Architecture

```text
             Web Browser
          http://localhost:8081
                   |
             Port Forwarding
                   |
          Employee App Service
                   |
          Employee App Pod
          Spring Boot :8080
                   |
             MySQL Service
                   |
              MySQL Pod
              MySQL :3306
                   |
          Persistent Volume
```

## 3. Kubernetes Resources

The deployment uses the following resources in the `employee-management` namespace:

| Resource | Name | Purpose |
|---|---|---|
| Namespace | employee-management | Isolates project resources |
| Deployment | employee-app | Runs Spring Boot application |
| Deployment | mysql | Runs MySQL database |
| Service | employee-app | Exposes application inside cluster |
| Service | mysql | Enables database connectivity |
| Secret | mysql-secret | Stores MySQL root password |
| PVC | mysql-pvc | Requests persistent database storage |

The MySQL PersistentVolumeClaim requests 2Gi of storage.

## 4. Deployment Steps

### Step 1: Build the Docker Image

```bash
docker build -t employee-management-system:3 .
```

### Step 2: Load the Image into Minikube

```bash
minikube image load employee-management-system:3
```

### Step 3: Create the Namespace

```bash
kubectl create namespace employee-management
```

### Step 4: Create the MySQL Secret

```bash
read -rsp "Enter MySQL password: " DB_PASSWORD
echo

kubectl create secret generic mysql-secret \
  --namespace employee-management \
  --from-literal=MYSQL_ROOT_PASSWORD="$DB_PASSWORD"

unset DB_PASSWORD
```

### Step 5: Deploy MySQL

```bash
kubectl apply -f k8s/mysql.yaml
```

Verify the database pod:

```bash
kubectl get pods -n employee-management
```

### Step 6: Deploy the Spring Boot Application

```bash
kubectl apply -f k8s/app.yaml
```

Check the deployment:

```bash
kubectl get deployments -n employee-management
kubectl get pods -n employee-management
kubectl get services -n employee-management
```

### Step 7: Access the Application

```bash
kubectl port-forward service/employee-app 8081:8080 \
  -n employee-management
```

Open the application in your browser:

http://localhost:8081

Keep the port-forward terminal running while accessing the application.

## 5. Application Testing

The application was tested successfully through its web interface.

| Operation | Result |
|---|---|
| Add Employee | Successful |
| View Employees | Successful |
| Update Employee | Successful |
| Delete Employee | Successful |

## 6. Troubleshooting

### MySQL JDBC Driver Error

**Problem:** Spring Boot failed to start with:

```text
Cannot load driver class: com.mysql.cj.jdbc.Driver
```

**Solution:** Added the MySQL Connector/J runtime dependency to `pom.xml`, rebuilt the Maven package and generated a new Docker image.

### Docker Credential Helper Error

**Problem:** Docker build failed because the WSL environment could not access the Docker Desktop credential helper.

**Solution:** Used a temporary Docker configuration:

```bash
mkdir -p /tmp/docker-test-config
printf '{"auths":{}}\n' > /tmp/docker-test-config/config.json
```

Then built the image using:

```bash
DOCKER_CONFIG=/tmp/docker-test-config \
docker build -t employee-management-system:3 .
```

### Kubernetes Application Access

Used Kubernetes port forwarding to access the application from the Windows browser.

## 7. Important Commands

```bash
kubectl get nodes

kubectl get pods -n employee-management

kubectl get deployments -n employee-management

kubectl get services -n employee-management

kubectl logs deployment/employee-app \
  -n employee-management

kubectl describe pod <pod-name> \
  -n employee-management
```

## 8. Key Learning Outcomes

- Containerized a Spring Boot application using Docker.
- Deployed a multi-container application on Kubernetes.
- Configured Kubernetes Deployments and Services.
- Managed database credentials using Kubernetes Secrets.
- Configured persistent storage using PersistentVolumeClaims.
- Connected application and database workloads using Kubernetes service discovery.
- Troubleshot Docker image and Kubernetes application startup issues.
- Verified application functionality through CRUD testing.

## 9. Future Enhancements

- Provision AWS infrastructure using Terraform.
- Store Docker images in Amazon ECR.
- Deploy the application on AWS EC2.
- Automate deployments using Jenkins CI/CD.
