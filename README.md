# PromptPulse – AI Token Usage Monitoring Platform

PromptPulse is an AI-powered monitoring platform designed to track and analyze LLM usage. It provides a centralized dashboard for monitoring engineers, language models, token consumption, and usage statistics.

The project combines a Spring Boot backend, a React frontend, and a dedicated Model Context Protocol (MCP) server to extend the application's capabilities with contextual tools.

## Overview

PromptPulse aims to make LLM usage easier to monitor and understand through an interactive dashboard and an AI assistant.

### Main Features

- **Dashboard:** Overview of platform activity and usage statistics.
- **AI Assistant:** Interact with a locally hosted language model.
- **Engineers Management:** View and manage engineer information.
- **Models Management:** Monitor registered language models.
- **Usage Tracking:** Explore token consumption and usage records.
- **AI Integration:** Use Ollama to run a local language model.
- **MCP Integration:** Connect the AI assistant to external tools through the Model Context Protocol.
- **Settings:** Manage frontend preferences locally in the browser.

## Architecture

The project consists of three main components:

```text
                    ┌──────────────────────┐
                    │     React Frontend   │
                    │   TypeScript / Vite  │
                    │      Port: 5173      │
                    └──────────┬───────────┘
                               │ HTTP / REST
                               ▼
                    ┌──────────────────────┐
                    │   Spring Boot API    │
                    │      Port: 8080      │
                    │                      │
                    │ Controllers          │
                    │ Services             │
                    │ Repositories         │
                    │ AI Integration       │
                    └──────┬────────┬──────┘
                           │        │
                    JDBC   │        │ MCP
                           ▼        ▼
                 ┌────────────┐  ┌─────────────────┐
                 │   MySQL    │  │   MCP Server    │
                 │  Database  │  │   Spring Boot   │
                 │            │  │   Port: 8081    │
                 └────────────┘  └────────┬────────┘
                                         │
                                         ▼
                                  ┌──────────────┐
                                  │  MySQL       │
                                  │  Database    │
                                  └──────────────┘

                    Spring AI ─────► Ollama
                                     qwen3:0.6b
```

### 1. Frontend – `promptpulse/frontend`

The frontend is a single-page application developed with React and TypeScript.

Responsibilities:
- Display the monitoring dashboard.
- Provide navigation between application pages.
- Communicate with the backend through REST APIs.
- Display usage information and AI assistant responses.
- Store local interface preferences in browser storage.

### 2. Backend – `promptpulse`

The backend is developed using Java and Spring Boot.

Responsibilities:
- Expose REST API endpoints.
- Manage engineers, language models, and usage records.
- Handle database operations through Spring Data JPA.
- Integrate the AI assistant using Spring AI.
- Communicate with the MCP server.
- Process AI requests and responses.

### 3. MCP Server – `PromptPulseMcpServer`

The MCP server is a separate Spring Boot application.

Its purpose is to expose tools that can be used by the AI application through the Model Context Protocol.

It includes:
- MCP server configuration.
- Usage-related tools.
- Monthly usage repository.
- Database access for retrieving monitoring information.

## Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Java 21, Spring Boot |
| AI Integration | Spring AI, Ollama |
| Language Model | Qwen3 0.6B |
| MCP | Model Context Protocol |
| Database | MySQL |
| Persistence | Spring Data JPA |
| Build Tool | Maven |
| Version Control | Git, GitHub |

## Project Structure

```text
TP3/
│
├── README.md
├── .gitignore
│
├── promptpulse/
│   ├── pom.xml
│   ├── mvnw
│   ├── mvnw.cmd
│   │
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/novastack/promptpulse/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── dto/
│   │   │   │   ├── model/
│   │   │   │   ├── repository/
│   │   │   │   ├── service/
│   │   │   │   └── PromptpulseApplication.java
│   │   │   │
│   │   │   └── resources/
│   │   │       └── application.properties.example
│   │   │
│   │   └── test/
│   │
│   └── frontend/
│       ├── package.json
│       ├── package-lock.json
│       ├── .env.example
│       └── src/
│           ├── components/
│           ├── pages/
│           ├── services/
│           ├── types/
│           └── App.tsx
│
└── PromptPulseMcpServer/
    ├── pom.xml
    ├── mvnw
    ├── mvnw.cmd
    ├── initialize.json
    ├── initialized.json
    ├── tools-list.json
    │
    └── src/
        ├── main/
        │   ├── java/com/novastack/promptpulse/mcpserver/
        │   │   ├── model/
        │   │   ├── repository/
        │   │   ├── tools/
        │   │   └── PromptPulseMcpServerApplication.java
        │   │
        │   └── resources/
        │       └── application.properties.example
        │
        └── test/
```

## Prerequisites

Before running the project, make sure you have installed:

- Java JDK 21 or later.
- Node.js and npm.
- MySQL 8.x.
- Ollama.
- Git.

## Installation and Configuration

### 1. Clone the repository

```bash
git clone https://github.com/khalil5944/PromptPulse.git
cd PomptPulse
```

### 2. Configure the MySQL database

Create the database:

```sql
CREATE DATABASE promptpulse;
```

Configure the database connection in both applications.

For the main backend:

```text
promptpulse/src/main/resources/application.properties
```

For the MCP server:

```text
PromptPulseMcpServer/src/main/resources/application.properties
```

Use the corresponding `application.properties.example` files as templates.

Update the database URL, username, and password according to your local MySQL configuration.

### 3. Configure Ollama

Install and start Ollama, then download the model:

```bash
ollama pull qwen3:0.6b
```

Make sure Ollama is available at:

```text
http://localhost:11434
```

### 4. Configure the frontend

Navigate to the frontend directory:

```bash
cd promptpulse/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:8080/api
```

## Running the Application

Start the different components in separate terminals.

### 1. Start the MCP Server

From the project root:

```powershell
cd PromptPulseMcpServer
.\mvnw.cmd spring-boot:run
```

The MCP server runs on port `8081`.

### 2. Start the Backend

Open another terminal:

```powershell
cd promptpulse
.\mvnw.cmd spring-boot:run
```

The backend runs on port `8080`.

### 3. Start the Frontend

Open another terminal:

```powershell
cd promptpulse/frontend
npm run dev
```

The frontend is available at:

```text
http://localhost:5173
```

## API Endpoints

The backend exposes REST endpoints under `/api`.

| Endpoint | Description |
|---|---|
| `/api/ai/ask` | Submit an AI question |
| `/api/ai/stream` | Receive a streamed AI response |

Additional endpoints are provided for engineers, models, quotas, and usage management.

## MCP Testing Files

The MCP server directory contains three JSON files:

- `initialize.json`: Tests the MCP initialization request.
- `initialized.json`: Represents the initialization notification.
- `tools-list.json`: Tests the request for available MCP tools.

These files can be used as examples when testing the MCP communication protocol.

## Security and Configuration

Sensitive configuration files are excluded from version control.

Before running the application:
- Configure your own database credentials.
- Keep API keys and passwords out of Git.
- Use the provided `.example` files as configuration templates.
- Never commit local environment files containing secrets.

## Project Goals

This project demonstrates the integration of several software engineering concepts:

- Full-stack application development.
- REST API design and implementation.
- Object-relational persistence.
- AI integration with a locally hosted LLM.
- Tool integration through the Model Context Protocol.
- Separation of concerns and layered architecture.
- Frontend/backend communication.

---

**PromptPulse**  
*AI Token Usage Monitoring Platform*

Developed as part of the Web Advanced course – ISIMM.