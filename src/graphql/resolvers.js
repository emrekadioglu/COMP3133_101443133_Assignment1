const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Employee = require('../models/Employee');
const { generateToken } = require('../utils/auth');
const { uploadBase64ToCloudinary } = require('../utils/cloudinary');
const {
  validateSignup,
  validateLogin,
  validateAddEmployee,
  validateUpdateEmployee,
} = require('./validators');

const toEmployeeResponse = (emp) => {
  if (!emp) return null;
  const d = emp.toObject ? emp.toObject() : emp;
  return {
    ...d,
    _id: d._id?.toString(),
    date_of_joining: d.date_of_joining ? new Date(d.date_of_joining).toISOString().split('T')[0] : null,
    created_at: (d.created_at || d.createdAt) ? new Date(d.created_at || d.createdAt).toISOString() : null,
    updated_at: (d.updated_at || d.updatedAt) ? new Date(d.updated_at || d.updatedAt).toISOString() : null,
  };
};

const resolvers = {
  Query: {
    // 2. Login - username/email and password
    async login(_, { input }) {
      const validation = validateLogin(input);
      if (!validation.valid) {
        return {
          success: false,
          message: validation.errors.join('; '),
          token: null,
          user: null,
        };
      }
      const { usernameOrEmail, password } = input;
      const user = await User.findOne({
        $or: [{ username: usernameOrEmail.trim() }, { email: usernameOrEmail.trim().toLowerCase() }],
      });
      if (!user) {
        return { success: false, message: 'Invalid username/email or password', token: null, user: null };
      }
      const match = await bcrypt.compare(password, user.password);
      if (!match) {
        return { success: false, message: 'Invalid username/email or password', token: null, user: null };
      }
      const token = generateToken(user._id.toString());
      return {
        success: true,
        message: 'Login successful',
        token,
        user: {
          _id: user._id.toString(),
          username: user.username,
          email: user.email,
          created_at: (user.created_at || user.createdAt)?.toISOString?.() || null,
          updated_at: (user.updated_at || user.updatedAt)?.toISOString?.() || null,
        },
      };
    },

    // 3. Get all employees
    async getAllEmployees() {
      try {
        const employees = await Employee.find().sort({ created_at: -1 });
        return {
          success: true,
          message: 'Employees retrieved successfully',
          employees: employees.map(toEmployeeResponse),
          count: employees.length,
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Failed to fetch employees',
          employees: [],
          count: 0,
        };
      }
    },

    // 5. Search employee by eid
    async getEmployeeById(_, { eid }) {
      if (!eid) {
        return { success: false, message: 'Employee ID (eid) is required', employee: null };
      }
      try {
        const employee = await Employee.findById(eid);
        if (!employee) {
          return { success: false, message: 'Employee not found', employee: null };
        }
        return {
          success: true,
          message: 'Employee found',
          employee: toEmployeeResponse(employee),
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Invalid employee ID or error fetching employee',
          employee: null,
        };
      }
    },

    // 8. Search by designation or department
    async getEmployeesByDesignationOrDepartment(_, { designation, department }) {
      if (!designation && !department) {
        return {
          success: false,
          message: 'Please provide designation or department (or both)',
          employees: [],
          count: 0,
        };
      }
      const filter = {};
      if (designation && designation.trim()) filter.designation = { $regex: designation.trim(), $options: 'i' };
      if (department && department.trim()) filter.department = { $regex: department.trim(), $options: 'i' };
      try {
        const employees = await Employee.find(filter).sort({ created_at: -1 });
        return {
          success: true,
          message: 'Employees retrieved successfully',
          employees: employees.map(toEmployeeResponse),
          count: employees.length,
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Failed to fetch employees',
          employees: [],
          count: 0,
        };
      }
    },
  },

  Mutation: {
    // 1. Signup
    async signup(_, { input }) {
      const validation = validateSignup(input);
      if (!validation.valid) {
        return {
          success: false,
          message: validation.errors.join('; '),
          token: null,
          user: null,
        };
      }
      const { username, email, password } = input;
      const existing = await User.findOne({
        $or: [{ username: username.trim() }, { email: email.trim().toLowerCase() }],
      });
      if (existing) {
        return {
          success: false,
          message: existing.username === username.trim() ? 'Username already taken' : 'Email already registered',
          token: null,
          user: null,
        };
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        password: hashedPassword,
      });
      const token = generateToken(user._id.toString());
      return {
        success: true,
        message: 'Account created successfully',
        token,
        user: {
          _id: user._id.toString(),
          username: user.username,
          email: user.email,
          created_at: (user.created_at || user.createdAt)?.toISOString?.() || null,
          updated_at: (user.updated_at || user.updatedAt)?.toISOString?.() || null,
        },
      };
    },

    // 4. Add new employee (with optional profile picture on Cloudinary)
    async addEmployee(_, { input }) {
      const validation = validateAddEmployee(input);
      if (!validation.valid) {
        return { success: false, message: validation.errors.join('; '), employee: null };
      }
      const existing = await Employee.findOne({ email: input.email.trim().toLowerCase() });
      if (existing) {
        return { success: false, message: 'An employee with this email already exists', employee: null };
      }
      let employee_photo = null;
      if (input.employee_photo_base64 && input.employee_photo_base64.trim()) {
        try {
          const uploaded = await uploadBase64ToCloudinary(input.employee_photo_base64);
          employee_photo = uploaded.secure_url;
        } catch (err) {
          return {
            success: false,
            message: 'Failed to upload profile picture: ' + (err.message || 'Cloudinary error'),
            employee: null,
          };
        }
      }
      const payload = {
        first_name: input.first_name.trim(),
        last_name: input.last_name.trim(),
        email: input.email.trim().toLowerCase(),
        gender: input.gender && ['Male', 'Female', 'Other'].includes(input.gender) ? input.gender : undefined,
        designation: input.designation.trim(),
        salary: Number(input.salary),
        date_of_joining: new Date(input.date_of_joining),
        department: input.department.trim(),
        employee_photo: employee_photo || undefined,
      };
      try {
        const employee = await Employee.create(payload);
        return {
          success: true,
          message: 'Employee added successfully',
          employee: toEmployeeResponse(employee),
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Failed to add employee',
          employee: null,
        };
      }
    },

    // 6. Update employee by eid
    async updateEmployee(_, { eid, input }) {
      if (!eid) {
        return { success: false, message: 'Employee ID (eid) is required', employee: null };
      }
      const validation = validateUpdateEmployee(input);
      if (!validation.valid) {
        return { success: false, message: validation.errors.join('; '), employee: null };
      }
      const employee = await Employee.findById(eid);
      if (!employee) {
        return { success: false, message: 'Employee not found', employee: null };
      }
      const updates = { ...input };
      if (updates.email) updates.email = updates.email.trim().toLowerCase();
      if (updates.first_name) updates.first_name = updates.first_name.trim();
      if (updates.last_name) updates.last_name = updates.last_name.trim();
      if (updates.designation) updates.designation = updates.designation.trim();
      if (updates.department) updates.department = updates.department.trim();
      if (updates.salary !== undefined) updates.salary = Number(updates.salary);
      if (updates.date_of_joining) updates.date_of_joining = new Date(updates.date_of_joining);
      if (updates.employee_photo_base64) {
        try {
          const uploaded = await uploadBase64ToCloudinary(updates.employee_photo_base64);
          updates.employee_photo = uploaded.secure_url;
        } catch (err) {
          return {
            success: false,
            message: 'Failed to upload profile picture: ' + (err.message || 'Cloudinary error'),
            employee: null,
          };
        }
        delete updates.employee_photo_base64;
      }
      delete updates.employee_photo_base64;
      try {
        const updated = await Employee.findByIdAndUpdate(eid, { $set: updates }, { new: true });
        return {
          success: true,
          message: 'Employee updated successfully',
          employee: toEmployeeResponse(updated),
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Failed to update employee',
          employee: null,
        };
      }
    },

    // 7. Delete employee by eid
    async deleteEmployee(_, { eid }) {
      if (!eid) {
        return { success: false, message: 'Employee ID (eid) is required', employee: null };
      }
      try {
        const employee = await Employee.findByIdAndDelete(eid);
        if (!employee) {
          return { success: false, message: 'Employee not found', employee: null };
        }
        return {
          success: true,
          message: 'Employee deleted successfully',
          employee: toEmployeeResponse(employee),
        };
      } catch (err) {
        return {
          success: false,
          message: err.message || 'Failed to delete employee',
          employee: null,
        };
      }
    },
  },
};

module.exports = resolvers;
