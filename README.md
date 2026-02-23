# COMP3133 Assignment 1 – Employee Management System

**Student ID:** 101443133  
**Repository:** COMP3133_101443133_Assignment1

Backend API built with **Node.js**, **Express**, **GraphQL** (Apollo Server), and **MongoDB**. Implements user signup/login and full employee CRUD with optional profile picture upload to Cloudinary.

---

## Features

| # | Type | Operation | Description |
|---|------|-----------|-------------|
| 1 | Mutation | Signup | Create new user account |
| 2 | Query | Login | Login with username/email and password |
| 3 | Query | GetAllEmployees | Get all employees |
| 4 | Mutation | AddEmployee | Add employee (optional profile photo on Cloudinary) |
| 5 | Query | GetEmployeeById | Get employee by `eid` (_id) |
| 6 | Mutation | UpdateEmployee | Update employee by `eid` |
| 7 | Mutation | DeleteEmployee | Delete employee by `eid` |
| 8 | Query | GetEmployeesByDesignationOrDepartment | Filter by designation and/or department |

- **Validation:** express-validator-style validation; errors returned in JSON.
- **Security:** Passwords hashed with bcrypt; optional JWT in `Authorization: Bearer <token>`.
- **Database:** MongoDB database name: `comp3133_101443133_Assigment1` (as per assignment).

---

## Setup

1. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd COMP3133_101443133_Assignment1
   npm install
   ```

2. **Environment**
   - Copy `.env.example` to `.env`.
   - Set `MONGODB_URI` (e.g. `mongodb://localhost:27017/comp3133_101443133_Assigment1`).
   - For Cloudinary (employee photos): set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
   - Optional: `JWT_SECRET`, `PORT` (default 4000).

3. **Run**
   ```bash
   npm run dev
   ```
   - API: `http://localhost:4000/graphql`  
   - Health: `http://localhost:4000/health`

---

## Sample User (for testing login)

After running **Signup** once, you can use:

- **Username:** `john_doe`
- **Email:** `john@example.com`
- **Password:** `password123`

(Or create your own via the Signup mutation.)

---

## Testing with Postman / GraphiQL

- **Method:** POST  
- **URL:** `http://localhost:4000/graphql`  
- **Headers:** `Content-Type: application/json`  
- **Body:** Raw JSON with `query` or `mutation` and `variables` (if any).

### Example operations

**Signup**
```json
{
  "query": "mutation Signup($input: SignupInput!) { signup(input: $input) { success message token user { _id username email } } }",
  "variables": {
    "input": {
      "username": "john_doe",
      "email": "john@example.com",
      "password": "password123"
    }
  }
}
```

**Login**
```json
{
  "query": "query Login($input: LoginInput!) { login(input: $input) { success message token user { _id username email } } }",
  "variables": {
    "input": {
      "usernameOrEmail": "john_doe",
      "password": "password123"
    }
  }
}
```

**Get all employees**
```json
{
  "query": "query { getAllEmployees { success message count employees { _id first_name last_name email designation department salary } } }"
}
```

**Add employee** (without photo)
```json
{
  "query": "mutation AddEmployee($input: AddEmployeeInput!) { addEmployee(input: $input) { success message employee { _id first_name last_name email } } }",
  "variables": {
    "input": {
      "first_name": "Jane",
      "last_name": "Smith",
      "email": "jane@company.com",
      "gender": "Female",
      "designation": "Developer",
      "salary": 5000,
      "date_of_joining": "2025-01-15",
      "department": "Engineering"
    }
  }
}
```

**Get employee by ID**
```json
{
  "query": "query GetEmployee($eid: ID!) { getEmployeeById(eid: $eid) { success message employee { _id first_name last_name email designation department } } }",
  "variables": { "eid": "<employee_id>" }
}
```

**Update employee**
```json
{
  "query": "mutation UpdateEmployee($eid: ID!, $input: UpdateEmployeeInput!) { updateEmployee(eid: $eid, input: $input) { success message employee { _id first_name salary } } }",
  "variables": {
    "eid": "<employee_id>",
    "input": { "salary": 6000 }
  }
}
```

**Delete employee**
```json
{
  "query": "mutation DeleteEmployee($eid: ID!) { deleteEmployee(eid: $eid) { success message employee { _id } } }",
  "variables": { "eid": "<employee_id>" }
}
```

**Search by designation or department**
```json
{
  "query": "query Search($designation: String, $department: String) { getEmployeesByDesignationOrDepartment(designation: $designation, department: $department) { success message count employees { _id first_name designation department } } }",
  "variables": { "designation": "Developer", "department": "Engineering" }
}
```

---

## Submission checklist

- [ ] MongoDB screenshots (collections)
- [ ] Postman collection exported and included
- [ ] Screenshots of each API test and response
- [ ] Project ZIP (without `node_modules`)
- [ ] GitHub repo link
- [ ] Sample user details for login (see above)
- [ ] Optional: hosted URL (Vercel, Heroku, Render, Docker, etc.)

---

## Tech stack

- Node.js, Express  
- Apollo Server (GraphQL)  
- MongoDB (Mongoose)  
- bcryptjs, JWT (optional)  
- Cloudinary (employee photos)  
- express-validator (validation logic)  
- dotenv
