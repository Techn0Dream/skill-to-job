pipeline {
    agent any

    environment {
        IMAGE_NAME = "careerpilot-ai"
        IMAGE_TAG = "${env.BUILD_NUMBER}"
        CONTAINER_PORT = 8000
    }

    stages {

        stage('1. Build: Docker Image') {
            steps {
                echo "Building Docker Image: ${IMAGE_NAME}:${IMAGE_TAG}"
                sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest ."
            }
        }

        stage('2. Test: Automated Pytest') {
            steps {
                echo "Running API Unit Tests inside container..."
                sh """
                docker run --rm ${IMAGE_NAME}:latest bash -c "python -m pytest tests/ -v"
                """
            }
        }

        stage('3. Code Quality: Flake8') {
            steps {
                echo "Running Static Code Analysis..."
                sh """
                docker run --rm ${IMAGE_NAME}:latest bash -c "flake8 . --max-line-length=120 || true"
                """
            }
        }

        stage('4. Security: Trivy Scan') {
            steps {
                echo "Running Security Scan..."
                sh "trivy image --severity HIGH,CRITICAL --no-progress ${IMAGE_NAME}:latest || true"
            }
        }

        stage('5. Deploy: Local Container') {
            steps {
                echo "Deploying container..."

                sh """
                docker rm -f ${IMAGE_NAME} || true
                docker run -d --name ${IMAGE_NAME} -p ${CONTAINER_PORT}:8000 ${IMAGE_NAME}:latest
                """
            }
        }

        stage('6. Release: Image Tagging') {
            steps {
                echo "Image ${IMAGE_NAME}:${IMAGE_TAG} tagged and ready"
            }
        }

        stage('7. Monitoring: Health Check') {
            steps {
                echo "Checking application health..."
                sleep 5

                sh """
                STATUS=\$(curl -s -o /dev/null -w "%{http_code}" http://localhost:${CONTAINER_PORT}/health)
                if [ "\$STATUS" != "200" ]; then
                    echo "Health check failed with status \$STATUS"
                    exit 1
                else
                    echo "Health check passed"
                fi
                """
            }
        }
    }

    post {
        success {
            echo "Pipeline SUCCESS — Application deployed"
        }
        failure {
            echo "Pipeline FAILED — Check logs"
        }
    }
}