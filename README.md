# Parent-Child Management System

A full-stack web application built using **React and Django REST Framework** to manage departments (parent records) and employees (child records) through CRUD operations.

## Overview

The Parent-Child Management System demonstrates a one-to-many database relationship between Departments and Employees.

- One Department can have multiple Employees.
- Each Employee belongs to one Department.
- Users can create, view, update, and delete both Departments and Employees through a single-page React interface.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- Axios
- CSS

### Backend
- Python
- Django
- Django REST Framework (DRF)
- SQLite
- django-cors-headers

## Features

### Department Management (Parent)
- Create new departments.
- View all departments.
- Update department information.
- Delete departments.

### Employee Management (Child)
- Create employees and assign them to departments.
- View all employees.
- Update employee information.
- Delete employees.

### Additional Features
- Single-page form-based interface.
- REST API integration using Axios.
- One-to-many relationship using Django ForeignKey.
- Django Admin panel for database management.
- Cross-Origin Resource Sharing (CORS) configuration.

## Database Relationship

The application uses a one-to-many relationship:

```text
Department
----------
id (Primary Key)
name
location

       |
       | One-to-Many
       |
       v

Employee
--------
id (Primary Key)
department (Foreign Key)
name
email
position
```

A department can have multiple employees, while each employee belongs to one department.

**Note:** Deleting a department also deletes its associated employees because `on_delete=models.CASCADE` is configured.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/departments/` | Get all departments |
| POST | `/api/departments/` | Create a department |
| GET | `/api/departments/<id>/` | Get a department |
| PUT | `/api/departments/<id>/` | Update a department |
| DELETE | `/api/departments/<id>/` | Delete a department |
| GET | `/api/employees/` | Get all employees |
| POST | `/api/employees/` | Create an employee |
| GET | `/api/employees/<id>/` | Get an employee |
| PUT | `/api/employees/<id>/` | Update an employee |
| DELETE | `/api/employees/<id>/` | Delete an employee |

## Installation and Setup

### Prerequisites
- Python
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd parent_child_project
```

### 2. Backend Setup

Navigate to the Django project directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

For macOS/Linux:

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install django djangorestframework django-cors-headers
```

Apply migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
npm install axios
```

Start the React development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## Project Structure

```text
parent_child_project/
│
├── backend/
│   ├── config/
│   │   ├── settings.py
│   │   └── urls.py
│   │
│   ├── management/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── admin.py
│   │
│   ├── manage.py
│   └── db.sqlite3
│
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    │
    ├── package.json
    └── index.html
```

*Folder names may differ depending on your actual local project structure.*

## Current Project Status

| Feature | Status |
|---|---|
| Django Project Setup | Completed |
| React Project Setup | Completed |
| Database Models | Completed |
| Serializers | Completed |
| REST API Development | Completed |
| Axios Integration | Completed |
| CORS Configuration | Completed |
| Department CRUD | Completed |
| Employee CRUD | Completed |
| Basic CSS Styling | Completed |
| Authentication | Not Implemented |
| Authorization | Not Implemented |

## Learning Objectives

This project demonstrates practical understanding of:

- Full-stack application development.
- React state management using `useState`.
- REST API development using Django REST Framework.
- Axios HTTP requests.
- Django Models and ForeignKey relationships.
- Serializers and API views.
- CRUD operations.
- Frontend-backend integration.

---

**Developed as a practical full-stack development project using React and Django.**
