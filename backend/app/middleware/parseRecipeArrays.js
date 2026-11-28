const parseRecipeArrays = (req, res, next) => {
    
  req.body.ingredients = req.body.ingredients
    .split(",")
    .map(item => item.trim());

  req.body.instructions = req.body.instructions
    .split(",")
    .map(item => item.trim());

  req.body.mealType = req.body.mealType
    .split(",")
    .map(item => item.trim());

  next();
};

module.exports = parseRecipeArrays;