pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'dockeradmin3001/nodejs-app-new'
        DOCKER_TAG = 'latest'
    }

    stages {

        stage('Build') {
            steps {
                echo 'Building Node.js Application...'
                sh 'npm install'
                sh 'docker build -t $DOCKER_IMAGE:$DOCKER_TAG .'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing Node.js Application...'
                sh 'node --check app.js'
            }
        }
        
        stage('Push Image') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: '85b6c2cf-2f1c-42dc-aa1b-71ade3e1eaee',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASSWORD'
                )]) {
                sh '''
                    echo "$DOCKER_PASSWORD" | docker login -u "$DOCKER_USER" --password-stdin

                    docker push $DOCKER_IMAGE:$DOCKER_TAG

                    docker logout
                '''
        }
    }
}

        stage('Deploy') {
            steps {
                echo 'Deploying Application...'
                echo 'Docker image is ready for deployment.'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}