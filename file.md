# CI/CD Pipeline Guide: GitHub → Jenkins → Docker → EC2

This guide outlines the steps to set up a continuous integration and continuous deployment (CI/CD) pipeline for a web application using GitHub, Jenkins, Docker, and AWS EC2.

## Pipeline Overview

1. **Developer** pushes code to a **GitHub** repository.
2. **GitHub Webhook** triggers a **Jenkins** pipeline.
3. **Jenkins** pulls the code, builds a **Docker image**, and pushes it to **Docker Hub** (or Amazon ECR).
4. **Jenkins** SSHes into the **EC2 instance**.
5. The **EC2 instance** pulls the latest Docker image and runs the container, replacing the old version.

---

## Prerequisites

1.  **GitHub Repository**: A repo containing your application code and a `Dockerfile`.
2.  **Jenkins Server**: A server (can be an EC2 instance) with Jenkins installed.
3.  **AWS EC2 Instance**: The target server where your application will be deployed.
4.  **Docker Hub Account**: To store your Docker images.

---

## Step 1: Prepare the EC2 Instance (Target Environment)

1. Launch an Ubuntu EC2 instance on AWS.
2. Connect to the instance via SSH.
3. Install Docker:
   ```bash
   sudo apt update
   sudo apt install docker.io -y
   sudo systemctl start docker
   sudo systemctl enable docker
   sudo usermod -aG docker ubuntu
   ```
4. Log out and log back in for group changes to take effect.
5. Create an SSH key pair on the Jenkins server and add the public key to `~/.ssh/authorized_keys` on this EC2 instance so Jenkins can connect seamlessly.

---

## Step 2: Configure Jenkins Server

1. **Install Plugins**:
   * Go to **Manage Jenkins** -> **Plugins**.
   * Install the following plugins:
     * **GitHub Integration Plugin**
     * **Docker Pipeline**
     * **SSH Agent Plugin** or **Publish Over SSH**
2. **Add Credentials**:
   * Go to **Manage Jenkins** -> **Credentials**.
   * Add **Docker Hub** credentials (Username and Password). Give it an ID like `dockerhub-creds`.
   * Add **EC2 SSH** credentials (SSH Username with private key). Give it an ID like `ec2-ssh-key`.
   * Add **GitHub** credentials (if the repo is private).

---

## Step 3: Create the Jenkinsfile

Create a `Jenkinsfile` in the root of your GitHub repository. This file defines the CI/CD pipeline stages.

```groovy
pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('dockerhub-creds')
        DOCKER_IMAGE = 'yourdockerhubusername/yourappname'
        DOCKER_TAG = "v${env.BUILD_NUMBER}"
        EC2_USER = 'ubuntu'
        EC2_IP = 'your.ec2.ip.address'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    sh "docker build -t ${DOCKER_IMAGE}:${DOCKER_TAG} ."
                    sh "docker tag ${DOCKER_IMAGE}:${DOCKER_TAG} ${DOCKER_IMAGE}:latest"
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    sh "echo \$DOCKERHUB_CREDENTIALS_PSW | docker login -u \$DOCKERHUB_CREDENTIALS_USR --password-stdin"
                    sh "docker push ${DOCKER_IMAGE}:${DOCKER_TAG}"
                    sh "docker push ${DOCKER_IMAGE}:latest"
                }
            }
        }

        stage('Deploy to EC2') {
            steps {
                sshagent(['ec2-ssh-key']) {
                    sh """
                    ssh -o StrictHostKeyChecking=no ${EC2_USER}@${EC2_IP} "
                        # Stop and remove existing container
                        docker stop yourapp_container || true
                        docker rm yourapp_container || true
                        
                        # Pull latest image
                        docker pull ${DOCKER_IMAGE}:latest
                        
                        # Run new container
                        docker run -d -p 80:80 --name yourapp_container ${DOCKER_IMAGE}:latest
                    "
                    """
                }
            }
        }
    }
    
    post {
        always {
            // Clean up workspace
            cleanWs()
            // Clean up local images on Jenkins server to save space
            sh "docker rmi ${DOCKER_IMAGE}:${DOCKER_TAG} || true"
            sh "docker rmi ${DOCKER_IMAGE}:latest || true"
        }
    }
}
```
*(Make sure to replace `yourdockerhubusername/yourappname` and `your.ec2.ip.address` with your actual details).*

---

## Step 4: Create Jenkins Job Config

1. In Jenkins, click **New Item**, give it a name, and select **Pipeline**.
2. **Build Triggers**: Check **GitHub hook trigger for GITScm polling**.
3. **Pipeline section**:
   * Definition: **Pipeline script from SCM**
   * SCM: **Git**
   * Repository URL: *Your GitHub Repo URL*
   * Script Path: `Jenkinsfile`
4. Click **Save**.

---

## Step 5: Configure GitHub Webhook

1. Go to your repository on GitHub -> **Settings** -> **Webhooks**.
2. Click **Add webhook**.
3. **Payload URL**: `http://<your-jenkins-server-ip>:8080/github-webhook/`
4. **Content type**: `application/json`
5. Ensure **Just the push event** is selected.
6. Click **Add webhook**.

---

## Step 6: Test the Pipeline

1. Make a small change to your application code (e.g., updating `index.html` or a component in your `src` folder).
2. Commit and push the changes to your GitHub repository.
3. The GitHub webhook will trigger the Jenkins pipeline.
4. Watch the Jenkins console output as it builds the Docker image, pushes it to Docker Hub, and completes the deployment via SSH to your EC2 instance.
5. Once finished, visit your EC2 instance's IP address (port 80) in your browser to see the live updates!
