const express = require('express');
const cors = require('cors');

const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express5');

const app = express();
const port = 3000;

// Employee data
let employees = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com'
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com'
  }
];

// GraphQL Schema
const typeDefs = `#graphql
  type Employee {
    id: ID!
    firstName: String!
    lastName: String!
    email: String!
  }

  type Query {
    employees: [Employee]
    employee(id: ID!): Employee
  }

  type Mutation {
    addEmployee(firstName: String!, lastName: String!, email: String!): Employee
    updateEmployee(id: ID!, firstName: String!, lastName: String!, email: String!): Employee
    deleteEmployee(id: ID!): String
  }
`;

// Resolvers
const resolvers = {
  Query: {
    employees: () => employees,

    employee: (_, { id }) =>
      employees.find(emp => emp.id === id)
  },

  Mutation: {
    addEmployee: (_, { firstName, lastName, email }) => {
      const newId = employees.length
        ? String(Math.max(...employees.map(emp => Number(emp.id))) + 1)
        : '1';

      const newEmployee = {
        id: newId,
        firstName,
        lastName,
        email
      };

      employees.push(newEmployee);
      return newEmployee;
    },

    updateEmployee: (_, { id, firstName, lastName, email }) => {
      const employee = employees.find(emp => emp.id === id);

      if (!employee) {
        return null;
      }

      employee.firstName = firstName;
      employee.lastName = lastName;
      employee.email = email;

      return employee;
    },

    deleteEmployee: (_, { id }) => {
      const exists = employees.some(emp => emp.id === id);

      employees = employees.filter(emp => emp.id !== id);

      return exists
        ? 'Employee deleted successfully'
        : 'Employee not found';
    }
  }
};

// Start Apollo Server
async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  app.use(cors());
  app.use(express.json());

  app.use('/graphql', expressMiddleware(server));

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`GraphQL endpoint: http://localhost:${port}/graphql`);
  });
}

startServer();
