# Node.js CI/CD Automation 🚀

This project demonstrates how to automate the build and deployment of a Node.js application using GitHub Actions, Docker, Docker Hub, and AWS EC2.

## 🛠️ Tech Stack

- Node.js & Express.js
- Docker
- GitHub Actions
- Docker Hub
- AWS EC2 (Ubuntu)

## ⚙️ CI/CD Workflow

The project uses three GitHub Actions workflows:

- **ci.yml:** Installs dependencies, validates the application, builds the Docker image, and pushes it to Docker Hub.
- **cd.yml:** Connects to EC2 through SSH, sets up Docker if required, pulls the latest image, and runs the application container.
- **final-cicd.yml:** Calls the CI and CD workflows in sequence.

## 🔄 Workflow

```text
Git Push
   |
   v
GitHub Actions
   |
   v
CI - Build & Push Image
   |
   v
Docker Hub
   |
   v
CD - Deploy to EC2
   |
   v
Application Live
```

## 🐳 Run Locally

Build the image:

```bash
docker build -t nodejs-app .
```

Run the container:

```bash
docker run -d -p 3000:3000 nodejs-app
```

Access the application:

```text
http://localhost:3000
```

## 📚 What I Learned

- Building Docker images.
- Automating CI/CD with GitHub Actions.
- Using reusable workflows.
- Pushing images to Docker Hub.
- Deploying applications on AWS EC2 using SSH.


[GitHub](https://github.com/PYL-patidar)  
[LinkedIn](https://www.linkedin.com/in/payal-patidar11/)