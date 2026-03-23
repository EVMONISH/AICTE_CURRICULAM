# AICTE Curriculum Management Portal

A Unified Portal for AICTE to manage Model Curriculums and for Institutes to map their internal syllabus against them.
Live Demo Link :  https://aicte-curriculamfrontend.vercel.app/
## 🚀 Key Features

*   **Role-Based Access Control**:
    *   **Admin (AICTE)**: Create/Edit Model Curriculums, Review Institute Submissions.
    *   **Institute (University)**: View Public Curriculums, Submit Mapping (PDF) for approval.
*   **Workflow Engine**: Create -> Map -> Submit -> Review -> Approve/Reject.
*   **Public Repository**: Searchable library of curriculums for transparency.

---

## 🛠️ Prerequisites

1.  **Node.js** (LTS Version): [Download](https://nodejs.org/)
2.  **MongoDB**: [Download](https://www.mongodb.com/try/download/community) (Ensure it is running)

---

## ⚙️ Installation & Setup

1.  **Open the Project**:
    Open the `MERN01` folder in VS Code or Terminal.

2.  **Install Dependencies**:
    Run this **one command** in the root folder to install everything (Backend + Frontend):
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    The server uses default settings, but ensure `server/.env` exists with:
    ```env
    MONGO_URI=mongodb://localhost:27017/aicte_curriculum_portal
    JWT_SECRET=your_secret_key
    PORT=5000
    ```

---

## ▶️ How to Run

1.  **Start the Application**:
    In the root terminal, run:
    ```bash
    npm run dev
    ```
    *This will start both the Backend (Port 5000) and Frontend (Port 5173).*

2.  **Access the Portal**:
    *   Go to **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📖 Application Workflow (How to Use)

### 1. Admin Workflow (AICTE)
*   **Login URL**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
*   **Credentials**:
    *   **Email**: `admin@aicte.gov.in`
    *   **Password**: `admin123`
*   **Actions**:
    *   **Create Curriculum**: Go to Dashboard -> "Create New Model". Fill details and "Publish".
    *   **Review Submissions**: Go to "Review Submissions" tab to see what institutes have uploaded. Click **Approve** or **Reject**.

### 2. Institute Workflow (University)
*   **Login URL**: [http://localhost:5173/login](http://localhost:5173/login)
*   **Credentials**:
    *   **Register** a new account OR use existing testing account (e.g., `admin@lpu.in` / `Bhashkar2005@`).
*   **Actions**:
    *   **Browse**: Click "Browse AICTE Curriculums".
    *   **Map**: Select a curriculum -> Click **"View Details"** -> Click **"Submit Mapping"**.
    *   **Upload**: Paste the link to your Mapped PDF (Google Drive/Dropbox).
    *   **Track**: See the status ("Pending", "Approved") on your Dashboard.

### 3. Public User
*   **URL**: [http://localhost:5173/curricula](http://localhost:5173/curricula)
*   **Access**: Can view and search all "Published" curriculums without logging in.

---

## ❓ Troubleshooting

*   **Login Failed**: If you see "Server error" or login spinning, restart the terminal (`Ctrl+C` then `npm run dev`).
*   **Blank Screen**: Ensure you are using the correct ports (Backend: 5000, Client: 5173).
