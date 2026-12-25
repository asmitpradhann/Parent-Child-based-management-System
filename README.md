# Parent-Child Management System

A full-stack web application built using **React and Django REST Framework** to manage Departments (Parent) and Employees (Child) through CRUD operations.

## Tech Stack
- **Frontend:** React.js, Vite, JavaScript, Axios, CSS
- **Backend:** Python, Django, Django REST Framework
- **Database:** SQLite

## Features
- Create, Read, Update and Delete Departments.
- Create, Read, Update and Delete Employees.
- One-to-Many relationship using Django ForeignKey.
- Single-page form-based React interface.
- REST API integration using Axios.
- CORS configuration.
- Django Admin panel.

## Database Relationship
- One Department can have multiple Employees.
- Each Employee belongs to one Department.
- Deleting a Department also deletes its associated Employees (`CASCADE`).

## Installation

**Backend:**
```bash
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

**Frontend:**
```bash
npm install
npm install axios
npm run dev
```

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/departments/` | View Departments |
| POST | `/api/departments/` | Add Department |
| PUT | `/api/departments/<id>/` | Update Department |
| DELETE | `/api/departments/<id>/` | Delete Department |
| GET | `/api/employees/` | View Employees |
| POST | `/api/employees/` | Add Employee |
| PUT | `/api/employees/<id>/` | Update Employee |
| DELETE | `/api/employees/<id>/` | Delete Employee |

## Project Status
- Department CRUD: Completed
- Employee CRUD: Completed
- React-Django Integration: Completed
- Authentication & Authorization: Not Implemented

**Developed as a practical Full-Stack Development Project.**
