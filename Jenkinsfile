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