import { useEffect, useState } from 'react';

const API = 'http://localhost:3000/graphql';

function App() {
  const [employees, setEmployees] = useState([]);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  const [editId, setEditId] = useState(null);

  // GraphQL request function
  async function request(query, variables = {}) {
    const response = await fetch(API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query, variables })
    });

    const result = await response.json();

    if (result.errors) {
      throw new Error(result.errors[0].message);
    }

    return result.data;
  }

  // Fetch all employees
  async function fetchEmployees() {
    try {
      const data = await request(`
        query {
          employees {
            id
            firstName
            lastName
            email
          }
        }
      `);

      setEmployees(data.employees);
    } catch (error) {
      alert('Unable to fetch employees. Check the backend server.');
    }
  }

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle input
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // Add or update employee
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (editId !== null) {
        await request(`
          mutation UpdateEmployee(
            $id: ID!
            $firstName: String!
            $lastName: String!
            $email: String!
          ) {
            updateEmployee(
              id: $id
              firstName: $firstName
              lastName: $lastName
              email: $email
            ) {
              id
              firstName
              lastName
              email
            }
          }
        `, {
          id: editId,
          ...form
        });

        alert('Employee updated successfully');
      } else {
        await request(`
          mutation AddEmployee(
            $firstName: String!
            $lastName: String!
            $email: String!
          ) {
            addEmployee(
              firstName: $firstName
              lastName: $lastName
              email: $email
            ) {
              id
              firstName
              lastName
              email
            }
          }
        `, form);

        alert('Employee added successfully');
      }

      setForm({
        firstName: '',
        lastName: '',
        email: ''
      });

      setEditId(null);
      await fetchEmployees();

    } catch (error) {
      alert(error.message);
    }
  }

  // Edit employee
  function handleEdit(employee) {
    setEditId(employee.id);

    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email
    });
  }

  // Delete employee
  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      await request(`
        mutation DeleteEmployee($id: ID!) {
          deleteEmployee(id: $id)
        }
      `, { id });

      alert('Employee deleted successfully');
      await fetchEmployees();

    } catch (error) {
      alert(error.message);
    }
  }

  // Cancel editing
  function handleCancel() {
    setEditId(null);

    setForm({
      firstName: '',
      lastName: '',
      email: ''
    });
  }

  return (
    <div>

      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId !== null ? 'Update Employee' : 'Add Employee'}
        </button>

        {editId !== null && (
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        )}

      </form>

      <h2>Employee List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>

              <td>
                <button onClick={() => handleEdit(employee)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(employee.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
