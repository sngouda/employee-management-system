
pipeline {
    agent any

    environment {
        AWS_REGION = 'ap-south-1'
        AWS_ACCOUNT_ID = '725123483333'
        ECR_REPOSITORY = 'employee-management-system'
        ECR_REGISTRY = '725123483333.dkr.ecr.ap-south-1.amazonaws.com'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building the Spring Boot application...'
                sh './mvnw clean compile'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                sh './mvnw test'
            }
        }

        stage('Package') {
            steps {
                echo 'Packaging the application...'
                sh './mvnw package -DskipTests'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t employee-management-system:${BUILD_NUMBER} .'
            }
        }

        stage('ECR Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'aws-ecr-credentials',
                        usernameVariable: 'AWS_ACCESS_KEY_ID',
                        passwordVariable: 'AWS_SECRET_ACCESS_KEY'
                    )
                ]) {
                    sh '''
                        set -e

                        export AWS_DEFAULT_REGION="$AWS_REGION"

                        aws ecr get-login-password --region "$AWS_REGION" |
                        docker login --username AWS --password-stdin "$ECR_REGISTRY"

                        docker tag employee-management-system:${BUILD_NUMBER} \
                            "$ECR_REGISTRY/$ECR_REPOSITORY:${BUILD_NUMBER}"

                        docker tag employee-management-system:${BUILD_NUMBER} \
                            "$ECR_REGISTRY/$ECR_REPOSITORY:latest"

                        docker push "$ECR_REGISTRY/$ECR_REPOSITORY:${BUILD_NUMBER}"

                        docker push "$ECR_REGISTRY/$ECR_REPOSITORY:latest"

                        docker logout "$ECR_REGISTRY"
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'CI/CD image build and ECR push completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
