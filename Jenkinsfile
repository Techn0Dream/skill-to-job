pipeline {
    agent any

    environment {
        // Define repository and image details
        IMAGE_NAME = "careerpilot-ai"
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        CONTAINER_PORT = 8000
    }

    stages {
        stage('1. Build: Docker Image') {
            steps {
                echo "Building Docker Image: ${IMAGE_NAME}:${IMAGE_TAG}"
                sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest .'
            }
        }

        stage('2. Test: Automated Pytest') {
            steps {
                echo "Running API Unit Tests inside a temporary container..."
                // Run tests inside a freshly built container
                sh '''
                docker run --rm ${IMAGE_NAME}:latest bash -c "pytest tests/ -v"
                '''
            }
        }

        stage('3. Code Quality: Flake8') {
            steps {
                echo "Running Static Code Analysis using Flake8..."
                sh '''
                docker run --rm ${IMAGE_NAME}:latest bash -c "flake8 main.py --max-line-length=120"
                '''
            }
            post {
                always {
                    echo "Code Quality Check Completed."
                }
            }
        }

        stage('4. Security: Trivy Scan') {
            steps {
                echo "Running Security Vulnerability Scan on Docker image..."
                // Assuming trivy is installed on the Jenkins worker node
                sh 'trivy image --severity HIGH,CRITICAL --no-progress ${IMAGE_NAME}:latest'
            }
        }

        stage('5. Deploy: Local Container') {
            steps {
                echo "Deploying the containerized application..."
                sh '''
                // Remove existing container if it exists
                docker rm -f ${IMAGE_NAME} || true
                
                // Run new container
                docker run -d --name ${IMAGE_NAME} -p ${CONTAINER_PORT}:8000 ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('6. Release: Image Tagging') {
            steps {
                echo "Releasing image: Tagging and readying for registry..."
                // Here we simulate pushing to a registry (e.g. DockerHub or ECR)
                // sh 'docker push myregistry.com/${IMAGE_NAME}:${IMAGE_TAG}'
                echo "Image ${IMAGE_NAME}:${IMAGE_TAG} is finalized and tagged."
            }
        }

        stage('7. Monitoring: Health Check') {
            steps {
                echo "Monitoring: Simulating production health check..."
                // Wait for the container to spin up fully
                sleep 5
                
                // Executing health check using curl against the container
                sh '''
                HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:${CONTAINER_PORT}/health)
                if [ "$HTTP_STATUS" != "200" ]; then
                    echo "Health check failed with status $HTTP_STATUS"
                    exit 1
                else
                    echo "Health check passed. Production simulation successful."
                fi
                '''
            }
        }
    }

    post {
        success {
            echo "Pipeline executed successfully! CareerPilot AI is running."
        }
        failure {
            echo "Pipeline failed. Please review the logs for errors."
            // Optionally clean up the container on failure
            // sh 'docker rm -f ${IMAGE_NAME} || true'
        }
    }
}
