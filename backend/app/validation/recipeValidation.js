const Joi = require("joi");

const createRecipe = Joi.object({
  name: Joi.string().min(2).trim().required().messages({
    "string.empty": "Recipe name is required",
    "string.min": "Recipe name must be at least 2 characters",
  }),

  desc: Joi.string().min(5).trim().required().messages({
    "string.empty": "Recipe desc is required",
    "string.min": "Recipe desc must be at least 5 characters",
  }),

  ingredients: Joi.array()
    .items(
      Joi.string().trim().required().messages({
        "string.empty": "Ingredient name is required",
      }),
    )
    .min(1)
    .required()
    .messages({
      "any.required": "Ingredients are required",
      "array.min": "At least one ingredient is required",
    }),

  instructions: Joi.array()
    .items(
      Joi.string().trim().required().messages({
        "string.empty": "Instruction is required",
      }),
    )
    .min(1)
    .required()
    .messages({
      "any.required": "Instructions are required",
      "array.min": "At least one instruction is required",
    }),

  mealType: Joi.array()
    .items(
      Joi.string().trim().required().messages({
        "string.empty": "Meal type is required",
      }),
    )
    .min(1)
    .required()
    .messages({
      "any.required": "Meal type is required",
      "array.min": "At least one meal type is required",
    }),

  cuisine: Joi.string().trim().required().messages({
    "string.empty": "Cuisine name is required",
  }),

  price: Joi.number().min(0).required().messages({
    "any.required": "Price is required",
    "number.base": "Price must be a number",
    "number.min": "Price cannot be negative",
  }),

  categoryId: Joi.string().required().messages({
    "any.required": "Category is required",
    "string.empty": "Category is required",
  }),

  prepTimeMinutes: Joi.number().min(1).max(120).optional().messages({
    "number.base": "Preparation time must be a number",
    "number.min": "Preparation time must be at least 1 minute",
    "number.max": "Preparation time must be at most 120 minutes",
  }),

  cookTimeMinutes: Joi.number().min(1).max(300).optional().messages({
    "number.base": "Cooking time must be a number",
    "number.min": "Cooking time must be at least 1 minute",
    "number.max": "Cooking time must be at most 300 minutes",
  }),

  rating: Joi.number().min(0).max(5).optional().messages({
    "number.base": "Rating must be a number",
    "number.min": "Rating cannot be less than 0",
    "number.max": "Rating must be at most 5",
  }),

  reviewCount: Joi.number().min(0).optional().messages({
    "number.base": "Review count must be a number",
    "number.min": "Review count cannot be negative",
  }),

  inStock: Joi.boolean().optional(),

  isDelete: Joi.boolean().optional(),
});

const updateRecipe = Joi.object({
  name: Joi.string()
    .min(2)
    .trim()
    .optional()
    .messages({ "string.min": "Recipe name must be at least 2 characters" }),
  desc: Joi.string()
    .min(5)
    .trim()
    .optional()
    .messages({ "string.min": "Recipe desc must be at least 5 characters" }),
  ingredients: Joi.array()
    .items(
      Joi.string()
        .trim()
        .required()
        .messages({ "string.empty": "Ingredient name is required" }),
    )
    .min(1)
    .optional()
    .messages({ "array.min": "At least one ingredient is required" }),
  instructions: Joi.array()
    .items(
      Joi.string()
        .trim()
        .required()
        .messages({ "string.empty": "Instruction is required" }),
    )
    .min(1)
    .optional()
    .messages({ "array.min": "At least one instruction is required" }),
  mealType: Joi.array()
    .items(
      Joi.string()
        .trim()
        .required()
        .messages({ "string.empty": "Meal type is required" }),
    )
    .min(1)
    .optional()
    .messages({ "array.min": "At least one meal type is required" }),
  cuisine: Joi.string()
    .trim()
    .optional()
    .messages({ "string.empty": "Cuisine name is required" }),
  price: Joi.number().min(0).optional().messages({
    "number.base": "Price must be a number",
    "number.min": "Price cannot be negative",
  }),
  categoryId: Joi.string().optional(),
  prepTimeMinutes: Joi.number().min(1).max(120).optional().messages({
    "number.base": "Preparation time must be a number",
    "number.min": "Preparation time must be at least 1 minute",
    "number.max": "Preparation time must be at most 120 minutes",
  }),
  cookTimeMinutes: Joi.number().min(1).max(300).optional().messages({
    "number.base": "Cooking time must be a number",
    "number.min": "Cooking time must be at least 1 minute",
    "number.max": "Cooking time must be at most 300 minutes",
  }),
  rating: Joi.number().min(0).max(5).optional().messages({
    "number.base": "Rating must be a number",
    "number.min": "Rating cannot be less than 0",
    "number.max": "Rating must be at most 5",
  }),
  reviewCount: Joi.number().min(0).optional().messages({
    "number.base": "Review count must be a number",
    "number.min": "Review count cannot be negative",
  }),
  inStock: Joi.boolean().optional(),
  isDelete: Joi.boolean().optional(),
});

module.exports = {
  createRecipe,
  updateRecipe,
};
