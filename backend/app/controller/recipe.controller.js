const Recipe = require("../models/recipe");

const cloudinary = require("../config/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");
const mongoose = require("mongoose");

class RecipeController {
  async createRecipe(req, res) {
    try {
      const {
        name,
        desc,
        ingredients,
        instructions,
        mealType,
        cuisine,
        price,
        prepTimeMinutes,
        cookTimeMinutes,
        categoryId,
        rating,
        reviewCount,
      } = req.body;

      const existingRecipe = await Recipe.findOne({ name, ingredients });

      if (existingRecipe) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Recipe already exist",
        });
      }

      const newRecipe = await new Recipe({
        name,
        desc,
        ingredients,
        instructions,
        mealType,
        cuisine,
        price,
        categoryId,
        prepTimeMinutes,
        cookTimeMinutes,
        rating,
        reviewCount,
        createdBy: req.user.id,
      });

      if (req.files) {
        newRecipe.images = req.files.map((file) => file.path);
        newRecipe.cloudinaryId = req.files.map((file) => file.filename);
      }

      const result = await newRecipe.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "Recipe created successfully",
          data: result,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async getRecipes(req, res) {
    try {
      const { category, search, page, limit } = req.query;

      let filter = {};

      if (category) {
        filter.categoryId = category;
      }

      if (search) {
        filter.name = { $regex: search, $options: "i" };
      }

      const skip = (Number(page) - 1) * Number(limit);

      const recipes = await Recipe.find(filter).skip(skip).limit(Number(limit));

      const total = await Recipe.countDocuments(filter);

      res.status(200).json({
        success: true,
        total,
        page: Number(page),
        limit: Number(limit),
        recipes,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async RecipeById(req, res) {
    try {
      const id = req.params.id;

      const singleRecipe = await Recipe.findById(id);

      if (!singleRecipe) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Recipe doesn't found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Recipe gets successfully",
        data: singleRecipe,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async togglePublishRecipe(req, res) {
    try {
      const id = req.params.id;

      const existingRecipe = await Recipe.findById(id);

      if (!existingRecipe) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Recipe cann't find",
        });
      }

      if (existingRecipe.isPublish === false) {
        const publishRecipe = await Recipe.findByIdAndUpdate(
          id,
          { isPublish: true },
          {
            new: true,
          },
        );
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Recipe Published successfully",
          data: publishRecipe,
        });
      } else {
        const unpublishRecipe = await Recipe.findByIdAndUpdate(
          id,
          { isPublish: false },
          {
            new: true,
          },
        );
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Recipe Unpublished successfully",
          data: unpublishRecipe,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateRecipe(req, res) {
    try {
      const id = req.params.id;

      const existingRecipe = await Recipe.findById(id);

      if (!existingRecipe) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Recipe not found",
        });
      }

      if (req.user.role === "cook") {
        if (String(existingRecipe.createdBy) !== String(req.user.id)) {
          return res.status(httpStatusCode.UNAUTHORIZED).json({
            success: false,
            message: "Unauthorized Access",
          });
        }
      }

      const {
        name,
        desc,
        ingredients,
        instructions,
        mealType,
        cuisine,
        price,
        categoryId,
        prepTimeMinutes,
        cookTimeMinutes,
        rating,
        reviewCount,
        inStock,
        isDelete,
      } = req.body;

      if (name !== undefined) {
        existingRecipe.name = name;
      }

      if (desc !== undefined) {
        existingRecipe.desc = desc;
      }

      if (Array.isArray(ingredients)) {
        existingRecipe.ingredients = ingredients;
      }

      if (Array.isArray(instructions)) {
        existingRecipe.instructions = instructions;
      }

      if (Array.isArray(mealType)) {
        existingRecipe.mealType = mealType;
      }

      if (cuisine !== undefined) {
        existingRecipe.cuisine = cuisine;
      }

      if (price !== undefined) {
        existingRecipe.price = price;
      }

      if (prepTimeMinutes !== undefined) {
        existingRecipe.prepTimeMinutes = prepTimeMinutes;
      }

      if (cookTimeMinutes !== undefined) {
        existingRecipe.cookTimeMinutes = cookTimeMinutes;
      }

      if (rating !== undefined) {
        existingRecipe.rating = rating;
      }

      if (reviewCount !== undefined) {
        existingRecipe.reviewCount = reviewCount;
      }

      if (inStock !== undefined) {
        existingRecipe.inStock = inStock;
      }

      if (isDelete !== undefined) {
        existingRecipe.isDelete = isDelete;
      }

      if (categoryId && mongoose.Types.ObjectId.isValid(categoryId)) {
        existingRecipe.categoryId = new mongoose.Types.ObjectId(categoryId);
      }

      if (req.files?.length > 0) {
        if (existingRecipe.cloudinaryId?.length) {
          for (const cloudinaryId of existingRecipe.cloudinaryId) {
            await cloudinary.uploader.destroy(cloudinaryId);
          }
        }

        existingRecipe.images = req.files.map((file) => file.path);
        existingRecipe.cloudinaryId = req.files.map((file) => file.filename);
      }

      const updatedRecipe = await existingRecipe.save();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Recipe updated successfully",
        data: updatedRecipe,
      });
    } catch (error) {
      console.log("UPDATE RECIPE ERROR:", error);

      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async softDeleteRecipe(req, res) {
    try {
      const id = req.params.id;

      const existingRecipe = await Recipe.findById(id);

      if (!existingRecipe) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Recipe does not found",
        });
      }

      await Recipe.findByIdAndUpdate(id, { isDelete: true }, { new: true });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Recipe deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteRecipe(req, res) {
    try {
      const id = req.params.id;

      //   console.log(req.params);

      const existingRecipe = await Recipe.findById(id);

      if (!existingRecipe) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Recipe cann't find",
        });
      }

      if (existingRecipe.cloudinaryId) {
        for (const cloudinaryId of existingRecipe.cloudinaryId) {
          await cloudinary.uploader.destroy(cloudinaryId);
        }
      }

      await Recipe.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Recipe deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new RecipeController();
