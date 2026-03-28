# Teacher Management System (Full Stack)

This is an interview task implementation for an Intern Full Stack Developer position. 

## Features
- **Backend**: CodeIgniter 4 with JWT Authentication.
- **Frontend**: ReactJS (Vite) with a premium glassmorphism UI.
- **API**: Token-based authentication for all protected routes.
- **Combined API**: A single POST endpoint to create both user and teacher records.
- **Datatables**: Styled tables for visualizing user and teacher data.

## Prerequisites
- PHP 8.1+
- Composer
- Node.js (v18+) & npm
- MySQL Server

## Execution Steps

### 1. Database Setup
1. Create a MySQL database named `teacher_management`.
2. Import the `database_export.sql` file provided in the root directory.

### 2. Backend Setup (CodeIgniter 4)
1. Navigate to the `backend` directory.
2. The code assumes `composer install` has been run to include `firebase/php-jwt`.
3. Configure the `.env` file (already provided with default local settings).
4. Run the application:
   ```bash
   php spark serve
   ```

### 3. Frontend Setup (ReactJS)
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### 4. Usage
1. Open the React app in your browser (default: `http://localhost:5173`).
2. Navigate to **Register** to create a new teacher account (handles both tables).
3. **Login** with the created credentials.
4. Access the **Users** and **Teachers** tabs to view the datatables.

## UI Design
The UI follows a modern **Glassmorphism** aesthetic with a dark theme, using Lucide icons for a premium feel and high-fidelity experience.
