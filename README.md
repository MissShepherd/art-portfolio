# Art Portfolio Test

This is a web project with a separate frontend and backend.  
The following guide explains how to set up and run the project locally, including all required dependencies.

---

##  Prerequisites

- **Node.js** installed  
- **npm** (comes with Node.js)  
- Database access configured via a `.env` file  

---

##  Installation

1. **Clone the repository**  
   Clone the repository to your local machine:
   ```bash
   git clone https://github.com/MissShepherd/art-portfolio.git
   cd art-portfolio-test


2. **Set up the `.env` file**
   Create a `.env` file in the project’s root directory to configure your database connection. Example:

   ```env
   DB_HOST=your_database_host
   DB_USER=your_database_user
   DB_PASS=your_database_password
   ```

---

##  Getting Started

### Frontend

1. **Navigate to the frontend directory**

   ```bash
   cd frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the frontend in development mode**

   ```bash
   npm run dev
   ```

   The frontend should now be accessible at `http://localhost:<PORT>` (depending on your configuration).

---

### Backend

1. **Navigate to the backend directory**

   ```bash
   cd ../backend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the backend server**

   ```bash
   node server.js
   ```

   The backend should now be running at `http://localhost:<PORT>`.

---

##  Troubleshooting

* **Missing modules**: Make sure `npm install` has been run successfully in both the frontend and backend directories.
* **Database connection**: Double-check your `.env` file and ensure that all database credentials are correct.

---

##  Additional Information

* **Report Issues**: If you encounter any problems, open an issue in the GitLab repository.
* **Contributions & Suggestions**: Contributions are welcome! Feel free to open a merge request.

---

© 2025 Art Portfolio Test — All rights reserved.