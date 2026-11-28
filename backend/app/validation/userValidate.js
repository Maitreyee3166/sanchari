const Joi = require("joi");

const userregisterSchema = Joi.object({

    name: Joi.string()
        .min(2)
        .max(50)
        .trim()
        .required()
        .messages({
            "string.empty": "Name is required",
            "string.min": "Name must be at least 2 characters",
            "string.max": "Name must be at most 50 characters"
        }),

    email: Joi.string()
        .email()
        .lowercase()
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Invalid email format",
            "any.required": "Email is required"
        }),

    password: Joi.string()
  .min(6)
  .max(20)
  .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/)
  .required()
  .messages({
    "any.required": "Password is required",
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
    "string.max": "Password must be at most 20 characters",
    "string.pattern.base":
      "Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character",
  }),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
            "string.empty": "Phone is required",
            "string.pattern.base": "Phone must be 10 digits",
            "any.required": "Phone is required"
        }),

    image: Joi.string().allow("").optional(),

    role: Joi.string()
    .empty("")
    .valid("user", "driver", "admin")
    .messages({
        "any.required": "Role is required",
        "any.only": "Role must be user, cook, or admin"
    })
});


const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .required()
        .messages({
            "string.empty": "Email is required",
            "string.email": "Invalid email format",
            "any.required": "Email is required"
        }),

    password: Joi.string()
        .min(6)
        .max(20)
        .required()
        .messages({
            "any.required": "Password is required",
            "string.empty": "Password is required",
            "string.min": "Password must be at least 6 characters",
            "string.max": "Password must be at most 20 characters"
        }),
});


module.exports = { userregisterSchema, loginSchema };