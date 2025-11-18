# InsightHub: AI Document Analyst (Next.js + Express + Gemini)

InsightHub is a specialized, full-stack application built to showcase **Large Language Model (LLM)** integration. It analyzes user-provided text, generates a concise summary, and extracts key entities using the Google Gemini API.

The architecture separates the fast Next.js presentation layer from the dedicated Node.js/Express API Gateway, demonstrating professional service separation.

---

## 🚀 Technology Stack

* **Frontend:** Next.js (v14+)
* **Backend:** Express.js (Node.js v20+)
* **AI/LLM Gateway:** **Google Gemini API** (via `@google/genai`)
* **API Documentation:** Not Applicable (Simple POST endpoint for AI demo)
* **Containerization:** Docker & Docker Compose
* **Language:** TypeScript

---

## 📦 Getting Started (1-Command Setup)

This entire development environment (frontend, backend, and API key management) is containerized with Docker Compose.

### Prerequisites

* [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
* [Git](https://git-scm.com/) installed.
* **API Key:** A valid **Gemini API Key** from Google AI Studio.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/viktortoman/portfolio-insighthub-nextjs-express.git](https://github.com/viktortoman/portfolio-insighthub-nextjs-express.git)
    cd insighthub-nextjs-express
    ```

2.  **Create the Environment File:**
    This step is **CRITICAL**. Copy the example file and paste your Gemini API key into the `GEMINI_API_KEY` field.

    *On macOS / Linux:*
    ```bash
    cp .env.example .env
    ```
    *(Edit the .env file to include your actual key.)*

3.  **Build and Run the Containers:**
    ```bash
    docker-compose up -d --build
    ```

That's it! Both the Next.js app and the Express API are now running.

## 🌐 Environment & Access Points

Once `docker-compose up` is complete, the environment is ready:

### 1. Frontend (Next.js Client)

* **Access:** `http://localhost:3000`
* **Location:** `/app-frontend` directory
* **Details:** The Next.js development server (Webpack/HMR). All API calls are routed via the Next.js built-in proxy to the backend.

### 2. Backend (Express API / AI Gateway)

* **Access:** `http://localhost:3001`
* **Location:** `/api-backend` directory
* **Details:** The Express server running via `nodemon`. This service holds the API key and handles the secure communication with the external Gemini API.
* **Test Endpoint:** `http://localhost:3001/api/status` (Health Check)

---

### Useful Docker Commands

* **To stop and remove data volumes (fresh start):**
    ```bash
    docker-compose down -v
    ```
* **To see the logs (e.g., for the API service to check for Gemini errors):**
    ```bash
    docker-compose logs -f api-backend
    ```
* **To install new Node packages (e.g., new dependencies):**
    ```bash
    docker-compose exec api-backend npm install <package_name>
    ```