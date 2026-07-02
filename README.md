# Implement IRSA for Application Access

## Project Overview

This project demonstrates how to securely access **Amazon DynamoDB** from an application running on **Amazon EKS** using **IAM Roles for Service Accounts (IRSA)**.

The application performs DynamoDB CRUD operations without storing AWS Access Keys inside the application, Kubernetes Secrets, or environment variables.

---

# Objective

Implement IRSA for Application Access.

The application should access Amazon DynamoDB securely using:

- IAM Policy
- IAM Role
- OIDC Provider
- Kubernetes ServiceAccount

without AWS Access Keys.

---

# Architecture

```
                     User
                       │
                       ▼
                Kubernetes Service
                       │
                       ▼
               Node.js Application
                       │
                       ▼
            Kubernetes ServiceAccount
                       │
                       ▼
            IAM Role (IRSA)
                       │
                       ▼
        AWS STS AssumeRoleWithWebIdentity
                       │
                       ▼
               Amazon DynamoDB
```

---

# Technologies Used

- Amazon EKS
- Amazon DynamoDB
- IAM Roles for Service Accounts (IRSA)
- AWS IAM
- OIDC Provider
- Node.js
- Express.js
- AWS SDK v3
- Docker
- Amazon ECR
- Kubernetes
- eksctl
- kubectl

---

# Project Structure

```
IRSA-Application-Access/
│
├── app/
│   ├── server.js
│   ├── dynamodb.js
│   ├── package.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── k8s/
│   ├── deployment.yaml
│   ├── service.yaml
│   └── serviceaccount.yaml
│
├── dynamodb-policy.json
│
└── README.md
```

---

# Prerequisites

- AWS CLI
- kubectl
- Docker
- eksctl
- Amazon EKS Cluster
- OIDC Provider
- Amazon DynamoDB Table
- Amazon ECR Repository

---

# DynamoDB Configuration

Table Name

```
Customer
```

Partition Key

```
customerId (String)
```

Billing Mode

```
PAY_PER_REQUEST
```

---

# IAM Policy

Permissions

- dynamodb:GetItem
- dynamodb:PutItem
- dynamodb:UpdateItem

The IAM policy follows the principle of least privilege and grants access only to the required DynamoDB table.

---

# IRSA Configuration

IRSA components:

- IAM Policy
- IAM Role
- OIDC Provider
- Kubernetes ServiceAccount

Authentication Flow

```
Pod
 │
 ▼
ServiceAccount
 │
 ▼
IAM Role
 │
 ▼
AWS STS
 │
 ▼
Temporary AWS Credentials
 │
 ▼
Amazon DynamoDB
```

No AWS credentials are stored inside:

- Source code
- Docker image
- Kubernetes Secret
- ConfigMap

---

# Build Docker Image

```bash
docker build -t customer-service:v1 .
```

---

# Push Image to Amazon ECR

```bash
docker tag customer-service:v1 <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/customer-service:v1

docker push <ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/customer-service:v1
```

---

# Deploy to Kubernetes

```bash
kubectl apply -f deployment.yaml

kubectl apply -f service.yaml
```

---

# Verify Deployment

```bash
kubectl get pods

kubectl get deployment

kubectl get svc
```

---

# REST APIs

## Create Customer

POST

```
/customer
```

Example Request

```json
{
  "customerId": "101",
  "name": "Dharshan",
  "city": "Coimbatore"
}
```

---

## Read Customer

GET

```
/customer/101
```

---

## Update Customer

PUT

```
/customer/101
```

Example Request

```json
{
  "name": "Dharshan R",
  "city": "Chennai"
}
```

---

# Validation

Verify ServiceAccount

```bash
kubectl get sa

kubectl describe sa customer-app-sa
```

Verify Application

```bash
kubectl logs deployment/customer-service
```

Verify DynamoDB

```bash
aws dynamodb get-item \
--table-name Customer \
--key '{"customerId":{"S":"101"}}'
```

Verify Kubernetes Resources

```bash
kubectl get pods

kubectl get deployment

kubectl get svc
```

---

# Security Features

- No AWS Access Keys
- IAM Roles for Service Accounts (IRSA)
- OIDC Authentication
- Temporary AWS Credentials
- Least Privilege IAM Policy
- Secure AWS SDK Authentication

---

# Expected Output

The application successfully performs:

- PutItem
- GetItem
- UpdateItem

using Amazon DynamoDB through IRSA without AWS access keys.

---

# Deliverables

- Amazon EKS Cluster
- IAM Policy
- IAM Role
- OIDC Provider
- Kubernetes ServiceAccount
- Node.js Application
- Docker Image
- Amazon ECR Image
- Kubernetes Deployment
- Kubernetes Service
- DynamoDB CRUD Operations

---

# Learning Outcomes

- Amazon EKS
- Amazon DynamoDB
- IAM Roles for Service Accounts (IRSA)
- OIDC Authentication
- AWS SDK v3
- Docker
- Amazon ECR
- Kubernetes Deployments
- Kubernetes Services
- Secure Cloud-Native Authentication

---

# Future Enhancements

- Delete Customer API
- List Customers API
- Swagger/OpenAPI Documentation
- Helm Chart
- Horizontal Pod Autoscaler (HPA)
- Prometheus Metrics
- Grafana Dashboard
- GitHub Actions CI/CD
- ArgoCD GitOps Deployment

---

# Author

**Dharshan R**

B.Tech Information Technology

DevOps & Cloud Enthusiast

GitHub: https://github.com/dharshanworks
