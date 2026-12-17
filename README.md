# Employee Management System – DevOps Project

An end-to-end DevOps project demonstrating how to containerize, test, provision infrastructure, and deploy a Java Spring Boot application using Docker, Kubernetes, Jenkins, Terraform, and AWS.

## Project Overview

The Employee Management System is a web-based application that allows users to manage employee records through a simple interface.

This project focuses on implementing DevOps practices around the application, including containerization, local Kubernetes deployment, infrastructure provisioning with Terraform, and Continuous Integration using Jenkins.

## Architecture

```text
                 Developer
                     |
                     v
               GitHub Repository
                     |
                     v
                  Jenkins
                     |
          +----------+----------+
          |          |          |
        Build       Test     Package
          |          |          |
          +----------+----------+
                     |
                     v
                Docker Build
                     |
                     v
              Amazon ECR
                     |
              Manual Deployment
                     |
                     v
                  AWS EC2
                     |
               Docker Compose
                     |
             +-------+-------+
             |               |
       Spring Boot App    MySQL 8.0
          Port 8080       Port 3306
```

**Local Kubernetes testing:**

```text
Developer
    |
    v
Docker Image
    |
    v
Minikube (Local Kubernetes)
    |
    +---- Employee Application
    |
    +---- MySQL Database
```

**AWS infrastructure provisioning:**

Terraform provisions the AWS infrastructure, including:

- VPC and public subnet
- Internet Gateway and route table
- Security Group
- IAM role and instance profile
- EC2 instance
- Amazon ECR repository
- EC2 SSH key pair

## Technology Stack

| Category | Technologies |
|---|---|
| Application | Java 21, Spring Boot 4 |
| Frontend | HTML, CSS, JavaScript |
| Database | MySQL 8.0 |
| Build Tool | Maven |
| Containerization | Docker, Docker Compose |
| Orchestration | Kubernetes, Minikube |
| CI | Jenkins |
| Cloud Platform | AWS |
| Container Registry | Amazon ECR |
| Infrastructure as Code | Terraform |
| Operating System | Ubuntu Linux |

## Application Features

- Add new employees
- View all employees
- Search employees by ID
- Update employee details
- Delete employee records
- Persistent MySQL database storage
- REST API integration with frontend

## Project Implementation

### 1. Application Development

Developed a Spring Boot application using Java 21 and Spring Data JPA.

Implemented REST API endpoints for employee CRUD operations and integrated a frontend using HTML, CSS, and JavaScript.

### 2. Docker Containerization

- Created a multi-stage Dockerfile to build and package the Spring Boot application.
- Used Docker Compose to run the application and MySQL database.
- Configured environment variables for database connectivity.
- Used Docker volumes for persistent MySQL storage.
- Added a MySQL health check to control application startup.

### 3. Local Kubernetes Deployment

Deployed the application locally using Minikube.

Kubernetes resources include:

- Namespace
- Deployments
- Services
- PersistentVolumeClaim
- Secrets

Verified application and database connectivity and tested CRUD operations through the Kubernetes service.

### 4. Jenkins Continuous Integration

Implemented a Jenkins pipeline integrated with the GitHub repository.

Pipeline stages:

1. Checkout – Retrieve source code from GitHub.
2. Build – Compile the Spring Boot application.
3. Test – Execute automated tests using Maven.
4. Package – Generate the application JAR.
5. Docker Build – Build the Docker image.
6. ECR Push – Authenticate with Amazon ECR and push versioned and `latest` image tags.

Configured Jenkins credentials securely for Amazon ECR authentication.

### 5. AWS Infrastructure Provisioning with Terraform

Used Terraform to provision AWS infrastructure in the Mumbai region (`ap-south-1`).

Provisioned resources include:

- VPC
- Public subnet
- Internet Gateway
- Route table and association
- Security Group
- IAM role and instance profile
- EC2 instance
- EC2 key pair
- Amazon ECR repository

Used Terraform outputs to retrieve the EC2 public IP and ECR repository URL.

### 6. AWS EC2 Deployment

Deployed the application on an Ubuntu EC2 instance.

- Installed Docker Engine and Docker Compose.
- Configured AWS CLI.
- Used an EC2 IAM role to authenticate with Amazon ECR for image pulls.
- Pulled the application image from ECR.
- Configured Docker Compose to run Spring Boot and MySQL.
- Used environment variables to manage database credentials.
- Verified application availability through the EC2 public endpoint.
- Tested employee CRUD operations after deployment.

**Deployment method:** Manual deployment using Docker Compose. Jenkins automates CI and ECR image publishing; automatic deployment from Jenkins to EC2 is not part of this project.

## Jenkins Pipeline

The Jenkins pipeline performs the following workflow:

```text
GitHub
   |
   v
Checkout
   |
   v
Maven Build
   |
   v
Automated Tests
   |
   v
Package JAR
   |
   v
Build Docker Image
   |
   v
Authenticate with ECR
   |
   v
Push Image to Amazon ECR
```

## Repository Structure

```text
employee-management-system/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   └── resources/
│   └── test/
│       └── resources/
│
├── frontend/
│
├── k8s/
│   ├── namespace.yaml
│   ├── mysql-deployment.yaml
│   ├── mysql-service.yaml
│   ├── mysql-pvc.yaml
│   ├── mysql-secret.yaml
│   ├── app-deployment.yaml
│   └── app-service.yaml
│
├── terraform/
│   ├── versions.tf
│   ├── vpc.tf
│   ├── security.tf
│   ├── keypair.tf
│   ├── iam.tf
│   ├── ec2.tf
│   ├── ecr.tf
│   └── outputs.tf
│
├── Dockerfile
├── compose.yaml
├── Jenkinsfile
├── .dockerignore
├── .gitignore
├── pom.xml
└── README.md
```

## Running Locally with Docker Compose

**Prerequisites:**
- Docker Engine
- Docker Compose

Clone the repository:

```bash
git clone https://github.com/sngouda/employee-management-system.git
cd employee-management-system
```

Create a `.env` file in the project root:

```env
DB_PASSWORD=your_secure_password
```

Build and start the containers:

```bash
docker compose up -d --build
```

Check container status:

```bash
docker compose ps
```

Access the application:

```text
http://localhost:8080
```

Stop the application:

```bash
docker compose down
```

The MySQL data volume is retained when using `docker compose down` without the `-v` option.

## AWS Deployment

The AWS deployment uses Terraform to provision the infrastructure and Amazon ECR to store the application image.

The EC2 instance runs Docker Compose with the Spring Boot application and MySQL database.

The application is accessible at:

```text
http://<EC2-PUBLIC-IP>:8080
```

Replace the placeholder with the public IP of your EC2 instance.

## Security Considerations

- Database credentials are stored outside source code using environment variables.
- Sensitive files such as `.env`, Terraform state files, and private SSH keys are excluded from Git.
- Jenkins AWS credentials are stored in Jenkins Credentials.
- EC2 uses an IAM instance role for ECR image access.
- SSH access should be restricted to trusted IP addresses.
- Use HTTPS and appropriate access controls before exposing the application for production use.

## Key Learning Outcomes

Through this project, I gained practical experience in:

- Building and containerizing a Java Spring Boot application.
- Running multi-container applications with Docker Compose.
- Deploying applications using Kubernetes and Minikube.
- Creating Jenkins CI pipelines.
- Integrating Jenkins with GitHub and Amazon ECR.
- Provisioning AWS infrastructure using Terraform.
- Deploying containerized applications on AWS EC2.
- Managing IAM roles, security groups, and cloud infrastructure.
- Troubleshooting application, container, database, and deployment issues.

## Future Improvements

- Implement automated Continuous Deployment using Jenkins in a separate project.
- Configure HTTPS using a domain name and reverse proxy.
- Introduce monitoring and centralized logging.
- Implement additional security controls and automated vulnerability scanning.

## Author

**GitHub:** https://github.com/sngouda

**Project Repository:** https://github.com/sngouda/employee-management-system
