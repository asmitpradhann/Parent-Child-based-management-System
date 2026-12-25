
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [department, setDepartment] = useState({
    name: "",
    location: "",
  });

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    position: "",
    department: "",
  });

  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [editingDepartmentId, setEditingDepartmentId] = useState(null);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);

  // READ DEPARTMENTS
  const getDepartments = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/departments/"
      );
      setDepartments(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // READ EMPLOYEES
  const getEmployees = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/employees/"
      );
      setEmployees(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // CREATE DEPARTMENT
  const addDepartment = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/departments/",
        department
      );

      alert("Department added!");

      setDepartment({ name: "", location: "" });
      getDepartments();

      console.log(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // CREATE EMPLOYEE
  const addEmployee = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/employees/",
        {
          ...employee,
          department: Number(employee.department),
        }
      );

      alert("Employee added!");

      setEmployee({
        name: "",
        email: "",
        position: "",
        department: "",
      });

      getEmployees();

      console.log(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  // SELECT DEPARTMENT FOR EDITING
  const editDepartment = (dept) => {
    setDepartment({
      name: dept.name,
      location: dept.location,
    });

    setEditingDepartmentId(dept.id);
  };

  // UPDATE DEPARTMENT
  const updateDepartment = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/departments/${editingDepartmentId}/`,
        department
      );

      alert("Department updated!");

      setEditingDepartmentId(null);
      setDepartment({ name: "", location: "" });

      getDepartments();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const editEmployee = (emp) => {
  setEmployee({
    name: emp.name,
    email: emp.email,
    position: emp.position,
    department: emp.department
  });

  setEditingEmployeeId(emp.id);
  };

  const updateEmployee = async () => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/employees/${editingEmployeeId}/`,
        {
          ...employee,
          department: Number(employee.department)
        }
      );

      alert("Employee updated!");

      setEditingEmployeeId(null);
      setEmployee({
        name: "",
        email: "",
        position: "",
        department: ""
      });

      getEmployees();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const deleteDepartment = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/departments/${id}/`
      );

      alert("Department deleted!");
      getDepartments();
      getEmployees();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(
        `http://127.0.0.1:8000/api/employees/${id}/`
      );

      alert("Employee deleted!");
      getEmployees();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };


  return (
    <div>
      <h1>Parent Child Management System</h1>

      <h2>Department (Parent)</h2>

      <input
        placeholder="Department Name"
        value={department.name}
        onChange={(e) =>
          setDepartment({ ...department, name: e.target.value })
        }
      />

      <input
        placeholder="Location"
        value={department.location}
        onChange={(e) =>
          setDepartment({ ...department, location: e.target.value })
        }
      />

      <button
        onClick={
          editingDepartmentId ? updateDepartment : addDepartment
        }
      >
        {editingDepartmentId ? "Update Department" : "Add Department"}
      </button>

      <h2>Employee (Child)</h2>

      <input
        placeholder="Employee Name"
        value={employee.name}
        onChange={(e) =>
          setEmployee({ ...employee, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={employee.email}
        onChange={(e) =>
          setEmployee({ ...employee, email: e.target.value })
        }
      />

      <input
        placeholder="Position"
        value={employee.position}
        onChange={(e) =>
          setEmployee({ ...employee, position: e.target.value })
        }
      />

      <input
        placeholder="Department ID"
        value={employee.department}
        onChange={(e) =>
          setEmployee({ ...employee, department: e.target.value })
        }
      />

      <button onClick={editingEmployeeId ? updateEmployee : addEmployee}>
        {editingEmployeeId ? "Update Employee" : "Add Employee"}
      </button>
      <hr />

      <h2>Departments</h2>

      <button onClick={getDepartments}>Load Departments</button>

      {departments.map((dept) => (
        <div key={dept.id}>
          <p>ID: {dept.id}</p>
          <p>Name: {dept.name}</p>
          <p>Location: {dept.location}</p>

          <button onClick={() => editDepartment(dept)}>
            Edit
          </button>

          <button onClick={() => deleteDepartment(dept.id)}>
            Delete
          </button>
        </div>
      ))}

      <hr />

      <h2>Employees</h2>

      <button onClick={getEmployees}>Load Employees</button>

      {employees.map((emp) => (
        <div key={emp.id}>
          <p>Name: {emp.name}</p>
          <p>Email: {emp.email}</p>
          <p>Position: {emp.position}</p>
          <p>Department ID: {emp.department}</p>

          <button onClick={() => editEmployee(emp)}>
            Edit
          </button>
          <button onClick={() => deleteEmployee(emp.id)}>
            Delete
          </button>
        </div>
      ))};
    </div>
  );
}

export default App;
