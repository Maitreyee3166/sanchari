const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const RecipeSchema = new Schema(
  {
    name: {
      type: String,
      //   required: true,
      //   trim: true,
    },

    desc: {
      type: String,
      trim: true,
    },

    ingredients: [String],

    instructions: [String],

    mealType: [String],

    cuisine: {
      type: String,
    },

    prepTimeMinutes: {
      type: Number,
    },

    cookTimeMinutes: {
      type: Number,
    },

    price: {
      type: Number,
      //   required: true,
      //   min: 0,
    },

    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "category",
      //   required: true,
    },

    images: {
      type: [String],
    },
    
    cloudinaryId: {
      type: [String],
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "user",
    },

    rating: {
      type: Number,
      default: 0,
    },

    reviewCount: {
      type: Number,
      default: 0,
    },

    inStock: {
      type: Boolean,
      default: true,
    },

    isPublish: {
      type: Boolean,
      default: false,
    },

    isDelete: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const RecipeModel = mongoose.model("Recipe", RecipeSchema);

module.exports = RecipeModel;
