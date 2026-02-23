# COMP3133 Assignment 1 – Submission Checklist Guide

Use this guide to prepare your **single DOCX file** and other submission items. Student ID: **101443133**.

---

## 1. MongoDB Console Screenshots

**What to do:** Show your MongoDB database and its collections.

- Open **MongoDB Compass** (or MongoDB Atlas in-browser, or `mongosh`).
- Connect to your database: `comp3133_101443133_Assigment1`.
- Take screenshots showing:
  - The database name and the list of collections (e.g. **users**, **employees**).
  - Optionally: one screenshot with a few documents from `users` and one from `employees` (you can blur sensitive data if needed).
- In your DOCX, add a section **"1. MongoDB Console Screenshots"** and paste these screenshots with short labels (e.g. "Database and collections", "Users collection sample").

---

## 2. Postman API Collection

**What to do:** Export and include the Postman collection in your submission.

- The project already includes: **`postman/COMP3133_Assignment1_Collection.json`**.
- **Option A:** Attach this file as-is to your submission (e.g. in the same ZIP as the project or in the DOCX as a linked file if allowed).
- **Option B:** Import it into Postman (Import → Upload Files → select the JSON), then in Postman: Collection → … → Export → Export Collection v2.1, and submit that exported file.
- In your DOCX, add a section **"2. Postman API Collection"** and state: *“Exported Postman collection attached as: COMP3133_Assignment1_Collection.json”* (or the filename you used).

---

## 3. Screenshots (Each API Tested with Response)

**What to do:** For each of the 8 operations, provide a screenshot showing the request and the response.

- **Tool:** Postman or GraphiQL (browser: `http://localhost:4000/graphql`).
- **For each operation:**
  1. Run the request (e.g. Signup, then Login, then Get All Employees, Add Employee, Get Employee by ID, Update Employee, Delete Employee, Search by Designation/Department).
  2. Capture a screenshot that shows:
     - The request (URL, body, or query/variables).
     - The response (status 200 and the JSON response body).
- In your DOCX, add a section **"3. Screenshots"** and for each API add a labeled screenshot, for example:
  - 3.1 Signup – request & response  
  - 3.2 Login – request & response  
  - 3.3 Get All Employees – request & response  
  - 3.4 Add Employee – request & response  
  - 3.5 Get Employee by ID – request & response  
  - 3.6 Update Employee – request & response  
  - 3.7 Delete Employee – request & response  
  - 3.8 Search by Designation or Department – request & response  

**Tip:** Create the sample user with Signup first, then use Login; add at least one employee with Add Employee, then use its `_id` for Get by ID, Update, and Delete.

---

## 4. Project ZIP File

**What to do:** Remove `node_modules` and ZIP the project.

- **Windows (PowerShell)** – from the **parent** of the project folder:
  ```powershell
  Compress-Archive -Path "COMP3133_101443133_Assignment1" -DestinationPath "COMP3133_101443133_Assignment1.zip"
  ```
  Before that, delete the `node_modules` folder inside the project:
  ```powershell
  Remove-Item -Recurse -Force "COMP3133_101443133_Assignment1\node_modules" -ErrorAction SilentlyContinue
  ```
- **Or manually:** Delete the `node_modules` folder inside your project, then right‑click the project folder → **Send to → Compressed (zipped) folder**.
- Do **not** include `.env` if it contains secrets; `.env.example` is enough.

---

## 5. GitHub Project Link

**What to do:** Push your code to GitHub and submit the repository URL.

- Create a new repository named: **`COMP3133_101443133_Assignment1`** (or as per your instructor).
- In your project folder (with `node_modules` removed if you prefer not to push it):
  ```bash
  git init
  git add .
  git commit -m "COMP3133 Assignment 1 - Employee Management System"
  git remote add origin https://github.com/YOUR_USERNAME/COMP3133_101443133_Assignment1.git
  git branch -M main
  git push -u origin main
  ```
- Ensure the README and all source files are pushed. In your DOCX, add a section **"5. GitHub Project Link"** and paste the repo URL (e.g. `https://github.com/YOUR_USERNAME/COMP3133_101443133_Assignment1`).

---

## 6. Sample User Detail (for Testing Login)

**What to do:** Include one set of credentials so the grader can test login.

Create a user with the **Signup** mutation first, then put this in your DOCX under **"6. Sample User Detail"**:

| Field    | Value            |
|----------|------------------|
| Username | `john_doe`       |
| Email    | `john@example.com` |
| Password | `password123`    |

**Steps for grader:**  
1. Start the app (`npm install`, then `npm run dev`).  
2. Ensure MongoDB is running and `.env` has `MONGODB_URI` (or use default).  
3. Call the **Login** query with `usernameOrEmail: "john_doe"` and `password: "password123"` (or use email instead of username).

---

## 7. Comments / Notes

**What to do:** Add a short “Comments” section in your DOCX with any helpful notes. You can use or adapt the following:

- **Database:** MongoDB database name used: `comp3133_101443133_Assigment1`. Collections: `users`, `employees`.
- **GraphQL endpoint:** All operations are available at `POST http://localhost:4000/graphql` (or your hosted URL). Content-Type: `application/json`. Body: JSON with `query` and optional `variables`.
- **Validation:** Input validation is applied (e.g. required fields, email format, salary ≥ 1000, gender enum). Errors are returned in the response body with `success: false` and a `message` string.
- **Employee photo:** Profile pictures are optional. If Cloudinary env vars are set, use `employee_photo_base64` (base64 string) in Add/Update employee to upload images; otherwise the API works without photos.
- **Security:** Passwords are hashed with bcrypt. Login returns a JWT in the `token` field; it can be sent in `Authorization: Bearer <token>` for future protected endpoints.

---

## 8. Hosting (Optional)

**What to do:** If you deploy the app, add the URL in your DOCX under **"8. Hosting"**.

- **Render / Railway / Heroku:** Deploy the Node app; set env vars (e.g. `MONGODB_URI`, `PORT`). Submit the live GraphQL URL (e.g. `https://your-app.onrender.com/graphql`).
- **Not hosted:** Write *“This project was not hosted; it can be run locally with `npm install`, `.env` configured, and `npm run dev`.”*

---

## Quick Reference – Sample User (Copy for DOCX)

```
Sample user for login testing (create first via Signup mutation):
  Username: john_doe
  Email:    john@example.com
  Password: password123
```

---

## DOCX Section Order (Suggested)

1. MongoDB Console Screenshots  
2. Postman API Collection (statement + attachment/link)  
3. Screenshots (each API with request and response)  
4. Project ZIP (statement that it’s attached or submitted separately)  
5. GitHub Project Link  
6. Sample User Detail  
7. Comments  
8. Hosting (or “Not hosted”)  

Good luck with your submission.
