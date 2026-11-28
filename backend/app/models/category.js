const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const CategorySchema = new Schema({
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },

    name: {
        type: String,
    },

    desc: {
        type: String,
    },
    
    image: {
      type: String,
      default: "",
    },

    cloudinaryId: {
      type: String,
      default: "",
    },

    isPublished: {
        type: Boolean,
        default: false
    },

    isDeleted: {
        type: Boolean,
        default: false
    }
},
{
    timestamps: true,
    versionKey: false
});


const CategoryModel = mongoose.model('category', CategorySchema);

module.exports = CategoryModel;