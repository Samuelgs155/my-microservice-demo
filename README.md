# 🚀 Microservice Demo -- Spring Boot + React + Docker + Jenkins

Proyecto Full Stack con arquitectura de microservicio usando:

-   🧠 Backend: Spring Boot 4 + JPA + MySQL
-   🎨 Frontend: React + Vite
-   🐳 Contenedores: Docker + Docker Compose
-   🔁 CI/CD: Jenkins
-   ☁️ Registro de imágenes: Docker Hub
-   📦 Control de versiones: GitHub

------------------------------------------------------------------------

## 📁 Estructura del Proyecto

    my-microservice-demo/
    ├── backend/
    ├── frontend/
    ├── docker-compose.yml
    ├── Jenkinsfile
    └── README.md

------------------------------------------------------------------------

## 🏗 Arquitectura

Browser → Frontend → Backend → MySQL

------------------------------------------------------------------------

## 🧪 API Endpoints

Base URL: `/api/products`

  Método   Endpoint             Descripción
  -------- -------------------- -------------
  GET      /api/products        Listar
  POST     /api/products        Crear
  PUT      /api/products/{id}   Editar
  DELETE   /api/products/{id}   Borrar

------------------------------------------------------------------------

## 🐳 Ejecutar con Docker

``` bash
docker compose up --build
```

Frontend: http://localhost:5173\
Backend: http://localhost:8080/api/products

------------------------------------------------------------------------

## 🔁 CI/CD

Pipeline con Jenkins que construye y publica imágenes en Docker Hub.

------------------------------------------------------------------------

## 👨‍💻 Autor

Proyecto demo para aprendizaje Fullstack / DevOps.
