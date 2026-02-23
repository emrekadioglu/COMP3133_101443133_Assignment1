const { gql } = require('apollo-server-express');

const typeDefs = gql`
  # ---------- User ----------
  type User {
    _id: ID!
    username: String!
    email: String!
    created_at: String
    updated_at: String
  }

  type AuthPayload {
    success: Boolean!
    message: String!
    token: String
    user: User
  }

  input SignupInput {
    username: String!
    email: String!
    password: String!
  }

  input LoginInput {
    usernameOrEmail: String!
    password: String!
  }

  # ---------- Employee ----------
  type Employee {
    _id: ID!
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: String!
    department: String!
    employee_photo: String
    created_at: String
    updated_at: String
  }

  type EmployeeResponse {
    success: Boolean!
    message: String!
    employee: Employee
  }

  type EmployeeListResponse {
    success: Boolean!
    message: String!
    employees: [Employee!]!
    count: Int
  }

  input AddEmployeeInput {
    first_name: String!
    last_name: String!
    email: String!
    gender: String
    designation: String!
    salary: Float!
    date_of_joining: String!
    department: String!
    employee_photo_base64: String
  }

  input UpdateEmployeeInput {
    first_name: String
    last_name: String
    email: String
    gender: String
    designation: String
    salary: Float
    date_of_joining: String
    department: String
    employee_photo_base64: String
  }

  # ---------- Queries ----------
  type Query {
    # Login - user can access the system (username/email + password)
    login(input: LoginInput!): AuthPayload!

    # Get all employees
    getAllEmployees: EmployeeListResponse!

    # Search employee by employee id (eid = _id)
    getEmployeeById(eid: ID!): EmployeeResponse!

    # Search employees by designation or department
    getEmployeesByDesignationOrDepartment(designation: String, department: String): EmployeeListResponse!
  }

  # ---------- Mutations ----------
  type Mutation {
    # Signup - create new account
    signup(input: SignupInput!): AuthPayload!

    # Add new employee (profile picture via base64 or Cloudinary URL)
    addEmployee(input: AddEmployeeInput!): EmployeeResponse!

    # Update employee by eid
    updateEmployee(eid: ID!, input: UpdateEmployeeInput!): EmployeeResponse!

    # Delete employee by eid
    deleteEmployee(eid: ID!): EmployeeResponse!
  }
`;

module.exports = typeDefs;
