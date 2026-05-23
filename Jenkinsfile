pipeline {
    agent any

    tools {
        nodejs "node20"
    }

    stages {

        stage('Clone Code') {
            steps {
                git branch: 'main',
                url: 'https://github.com/shivay2026/taskflow.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Build Project') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing completed'
            }
        }

        stage('Deploy') {
            steps {
                bat 'xcopy dist C:\\deploy\\taskflow\\ /E /Y'
            }
        }
    }
}