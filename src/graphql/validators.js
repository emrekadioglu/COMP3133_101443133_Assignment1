const { body, validationResult } = require('express-validator');

// Reusable validation runner (for use outside Express route - e.g. in resolvers)
const runValidation = (validations) => {
  return async (req) => {
    await Promise.all(validations.map((v) => v.run(req)));
    return validationResult(req);
  };
};

const signupValidations = [
  body('username').trim().notEmpty().withMessage('Username is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const loginValidations = [
  body('usernameOrEmail').trim().notEmpty().withMessage('Username or email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

const addEmployeeValidations = [
  body('first_name').trim().notEmpty().withMessage('First name is required'),
  body('last_name').trim().notEmpty().withMessage('Last name is required'),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('gender').optional().isIn(['Male', 'Female', 'Other']).withMessage('Gender must be Male, Female, or Other'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
  body('salary').isFloat({ min: 1000 }).withMessage('Salary must be at least 1000'),
  body('date_of_joining').notEmpty().withMessage('Date of joining is required'),
  body('department').trim().notEmpty().withMessage('Department is required'),
];

const updateEmployeeValidations = [
  body('first_name').optional().trim().notEmpty(),
  body('last_name').optional().trim().notEmpty(),
  body('email').optional().trim().isEmail(),
  body('gender').optional().isIn(['Male', 'Female', 'Other']),
  body('designation').optional().trim().notEmpty(),
  body('salary').optional().isFloat({ min: 1000 }),
  body('date_of_joining').optional().notEmpty(),
  body('department').optional().trim().notEmpty(),
];

/**
 * Validate GraphQL input using express-validator style checks (no req object)
 * Returns { valid: boolean, errors: string[] }
 */
function validateSignup(input) {
  const errors = [];
  if (!input.username || !input.username.trim()) errors.push('Username is required');
  if (!input.email || !input.email.trim()) errors.push('Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.push('Valid email is required');
  if (!input.password) errors.push('Password is required');
  else if (input.password.length < 6) errors.push('Password must be at least 6 characters');
  return { valid: errors.length === 0, errors };
}

function validateLogin(input) {
  const errors = [];
  if (!input.usernameOrEmail || !input.usernameOrEmail.trim()) errors.push('Username or email is required');
  if (!input.password) errors.push('Password is required');
  return { valid: errors.length === 0, errors };
}

function validateAddEmployee(input) {
  const errors = [];
  if (!input.first_name || !input.first_name.trim()) errors.push('First name is required');
  if (!input.last_name || !input.last_name.trim()) errors.push('Last name is required');
  if (!input.email || !input.email.trim()) errors.push('Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.push('Valid email is required');
  if (input.gender && !['Male', 'Female', 'Other'].includes(input.gender)) errors.push('Gender must be Male, Female, or Other');
  if (!input.designation || !input.designation.trim()) errors.push('Designation is required');
  const salary = Number(input.salary);
  if (salary === undefined || isNaN(salary) || salary < 1000) errors.push('Salary must be at least 1000');
  if (!input.date_of_joining) errors.push('Date of joining is required');
  if (!input.department || !input.department.trim()) errors.push('Department is required');
  return { valid: errors.length === 0, errors };
}

function validateUpdateEmployee(input) {
  const errors = [];
  if (input.gender && !['Male', 'Female', 'Other'].includes(input.gender)) errors.push('Gender must be Male, Female, or Other');
  if (input.salary !== undefined && input.salary !== null) {
    const salary = Number(input.salary);
    if (isNaN(salary) || salary < 1000) errors.push('Salary must be at least 1000');
  }
  return { valid: errors.length === 0, errors };
}

module.exports = {
  runValidation,
  signupValidations,
  loginValidations,
  addEmployeeValidations,
  updateEmployeeValidations,
  validateSignup,
  validateLogin,
  validateAddEmployee,
  validateUpdateEmployee,
};
