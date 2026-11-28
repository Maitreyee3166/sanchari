const Joi = require("joi");

const categorySchema = Joi.object({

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

    desc: Joi.string()
        .min(5)
        .trim()
        .required()
        .messages({
            "string.empty": "Desc is required",
            "string.min": "Desc must be at least 5 characters",
        }),
    
    image: Joi.string().allow("").optional(),

    
});


module.exports = { categorySchema };