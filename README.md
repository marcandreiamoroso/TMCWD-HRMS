# TMCWD HRMS – Installation Guide

Follow these instructions after cloning the project from GitHub.

## 1. Prerequisites

Before opening the project, install the following:

| Software           | Purpose                       |
| ------------------ | ----------------------------- |
| Git                | Clone the project from GitHub |
| PHP 8.5            | Run the Laravel backend       |
| Composer           | Install Laravel dependencies  |
| Node.js (LTS)      | Run the React frontend        |
| MySQL Server 8.4   | Database                      |
| Visual Studio Code | Code editor                   |

Make sure PHP has the `pdo_mysql` extension enabled.

You can check your installations using:

```powershell
git --version
php -v
composer --version
node -v
npm -v
```

## 2. Clone the Repository

Open PowerShell or the VS Code terminal.

Navigate to the folder where you want to save the project.

```powershell
git clone YOUR_GITHUB_REPOSITORY_URL
```

Enter the project directory:

```powershell
cd TMCWD-HRMS
```

Open the project in VS Code:

```powershell
code .
```

## 3. Set Up the Laravel Backend

Open a new terminal in VS Code.

Navigate to the backend folder:

```powershell
cd backend
```

Install the Laravel dependencies:

```powershell
composer install
```

Create your environment configuration:

```powershell
Copy-Item .env.example .env
```

Generate the application key:

```powershell
php artisan key:generate
```

### Configure the Database

Open `backend/.env` and update the database settings:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tmcwd_hrms
DB_USERNAME=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
```

Create a MySQL database named:

```sql
CREATE DATABASE tmcwd_hrms;
```

Use the username and password configured on your own computer.

### Run Database Migrations

Make sure your MySQL server is running.

Then execute:

```powershell
php artisan migrate
```

This creates the database tables required by the application.

### Start the Laravel Server

```powershell
php artisan serve
```

The backend should now be available at:

`http://127.0.0.1:8000`

Keep this terminal running.

## 4. Set Up the React Frontend

Open another terminal in VS Code.

Navigate to the frontend folder:

```powershell
cd frontend
```

Install the frontend dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

The frontend should now be available at:

`http://localhost:5173`

Open that address in your browser.

## 5. Running the Project

Whenever you want to use the project again, follow these steps:

**Terminal 1 – Laravel Backend**

```powershell
cd backend
php artisan serve
```

**Terminal 2 – React Frontend**

```powershell
cd frontend
npm run dev
```

Open:

`http://localhost:5173`

Both servers must be running for the frontend to communicate with the backend.

## 6. Important Reminders

- Never upload your `.env` file to GitHub.
- Do not upload `node_modules` or `vendor` folders.
- Keep `composer.lock` and `package-lock.json` in the repository.
- Each developer must create their own `.env` file.
- Each developer must create their own MySQL database.
- Do not change the API URL unless you also update the backend configuration.
- The prototype login and sample frontend data may not be connected to Laravel authentication or database storage.

## 7. Common Errors

**Error: `php is not recognized`**

Add your PHP installation directory to your Windows PATH.

**Error: `could not find driver`**

Enable the `pdo_mysql` extension in your PHP `php.ini` file.

**Error: `SQLSTATE[HY000] [1049] Unknown database`**

Create the `tmcwd_hrms` database in MySQL.

**Error: `npm is not recognized`**

Install Node.js and restart your terminal.

**Error: `composer install` fails**

Check that PHP and Composer are installed correctly and that your PHP version meets the project's requirements.

**Error: Frontend cannot connect to backend**

Make sure the Laravel server is running at `http://127.0.0.1:8000` and check the frontend API configuration.

---

**You're ready to run the TMCWD HRMS project!**
