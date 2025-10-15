const { gql } = require('apollo-server-express');

// Sample in-memory data
const users = [
  { id: '1', name: 'Rathin', email: 'rathin@example.com' },
  { id: '2', name: 'Aditi', email: 'aditi@example.com' },
];
const departments = [
  { id: '1', name: 'HR', description: 'Human Resources Department' },
  { id: '2', name: 'IT', description: 'Information Technology Department' },
];

// Define schema
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }
  type Department {
    id: ID!
    name: String!
    description: String!
  }

  type Query {
    users: [User]
    user(id: ID!): User
    departments: [Department]
  }

  type Mutation {
    addUser(name: String!, email: String!): User
    addDepartment(name: String!, description: String!): Department
  }
     
`;

// Define resolvers
const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find(u => u.id === id),
    departments: () => departments,
  },
  Mutation: {
    addUser: (_, { name, email }) => {
      const newUser = { id: String(users.length + 1), name, email };
      users.push(newUser);
      return newUser;
    },
    addDepartment: (_, { name, description }) => {
      const newDepartment = { id: String(departments.length + 1), name, description };
      departments.push(newDepartment);
      return newDepartment;
    },
  },
};

module.exports = { typeDefs, resolvers };
