const Category = require("../models/category");
const mongoose = require("mongoose");
const httpStatusCode = require("../utils/httpStatusCode");
const cloudinary = require("../config/cloudinary");

class CategoryController {
  async createCategory(req, res) {
    try {
      const { name, desc } = req.body;

      const existingCategory = await Category.findOne({ name });

      if (existingCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category already exist",
        });
      }

      const newCategory = await Category({
        name,
        desc,
        createdBy: req.user.id,
      });

      if (req.file) {
        newCategory.image = req.file.path;
        newCategory.cloudinaryId = req.file.filename;
      }

      const result = await newCategory.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "Category created successfully",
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

  async allCategory(req, res) {
    try {
      const allCategories = await Category.find({ isPublished: true });

      if (allCategories.length === 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category cann't find",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category get successfully",
        data: allCategories,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async categoryById(req, res) {
    try {
      const id = req.params.id;

      // console.log(req.params.id);
      
      const singleCategory = await Category.findById(id);

      // console.log(singleCategory);
      
      if (!singleCategory) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category doesn't found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category gets successfully",
        data: singleCategory,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async togglePublishCategory(req, res) {
    try {
      const id = req.params.id;

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category cann't find",
        });
      }

      if (existingCategory.isPublished === false) {
        const publishCategory = await Category.findByIdAndUpdate(
          id,
          { isPublished: true },
          {
            new: true,
          },
        );
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Category Published successfully",
          data: publishCategory,
        });
      } else {
        const updatedCategory = await Category.findByIdAndUpdate(
          id,
          { isPublished: false },
          {
            new: true,
          },
        );

        if (updatedCategory) {
          return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Category updated successfully",
            data: updatedCategory,
          });
        }
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateCategory(req, res) {
    try {
      const id = req.params.id;

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category does not found",
        });
      }

      if (existingCategory.createdBy.toString() !== req.user.id.toString()) {
        return res.status(httpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Unauthorized Access",
        });
      }

      const { name, desc } = req.body;

      if (name) {
        existingCategory.name = name;
      }

      if (desc) {
        existingCategory.desc = desc;
      }

      if (req.file) {
        if (existingCategory.cloudinaryId) {
          await cloudinary.uploader.destroy(existingCategory.cloudinaryId);
        }

        existingCategory.image = req.file.path;
        existingCategory.cloudinaryId = req.file.filename;
      }

      const updatedCategory = await existingCategory.save();

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category updated successfully",
        data: updatedCategory,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async softDeleteCategory(req, res) {
    try {
      const id = req.params.id;

      // console.log(req.params);

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category cann't find",
        });
      }

      await Category.findByIdAndUpdate(id, { isDeleted: true }, { new: true });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteCategory(req, res) {
    try {
      const id = req.params.id;

      // console.log(req.params);

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category cann't find",
        });
      }

      if (existingCategory.cloudinaryId) {
        await cloudinary.uploader.destroy(existingCategory.cloudinaryId);
      }

      await Category.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new CategoryController();
