pipeline {
    agent any

    environment {
        DEPLOY_DIR = "/var/www/html/sample-node-app"
        NODE_HOME = "/usr/bin" // Adjust if Node is installed in a different path
        PATH = "${env.NODE_HOME}:${env.PATH}"
    }

    stages {
        stage('Clone Repository') {
            steps {
                git 'https://github.com/akashS-addweb/terraform_with_ansible.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('app') {
                    sh 'npm install'
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('app') {
                    sh 'npm test'
                }
            }
        }

        stage('Deploy App') {
            steps {
                sh '''
                mkdir -p $DEPLOY_DIR
                cp -r app/* $DEPLOY_DIR/
                '''
            }
        }

        stage('Restart Application') {
            steps {
                // Use PM2 to restart or start the app
                sh '''
                if pm2 describe sample-node-app > /dev/null; then
                    pm2 restart sample-node-app
                else
                    pm2 start $DEPLOY_DIR/index.js --name sample-node-app
                fi
                '''
            }
        }
    }

    post {
        success {
            echo "✅ Deployment successful!"
        }
        failure {
            echo "❌ Deployment failed!"
        }
    }
}

