import expenseModel from "../models/expense.model.js";

/**
 * @route api/test/checkCategory
 * @description Check if the User has a particular expense category
 * @access Private
 */

async function checkCategory(req, res){
  try{

    const category = req.query.search;
    const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);

    if(!category){
      return res.status(400).json({
        success: false,
        message:"No query found"
      })
    }

    const checkResult = await expenseModel.find.includes({
      category: capitalizedCategory,
      user: req.user.id
    })

    console.log(capitalizedCategory)
    
    if(checkResult.length === 0 ){ // Since findOne always return an Array
      return res.status(400).json({
        success: false,
        message: "No category found"
      })
    }

    return res.status(200).json({
      success: true,
      message:`Fetched Items of ${category} category`,
      data: checkResult
    })

  }
  catch(error){
    return res.status(500).json({
      success: false,
      message:"Internal server error",
      error: error.message
    })
  }
}

async function checkExtra(req, res){
  try{

    const category = req.query.search;

    const capitalizedCategory = category.charAt(0).toUpperCase() + category.slice(1);

    if(!category){
      return res.status(400).json({
        success: false,
        message:"No category found"
      })
    }

    const checkResult = await expenseModel.find({
      category: {
        $regex: capitalizedCategory,
        $options: "i" // i means case sensitive
      },
      user: req.user.id
    })

    if(checkResult.length === 0){
      return res.status(400).json({
        success: false,
        message:"No category found"
      })
    }

    return res.status(200).json({
      success: false,
      message: `Fetched Items of ${category} category`,
      data: checkResult
    })

  }
  catch(error){
    return res.status(500).json({
      success: false,
      message:"Internal server error",
      error: error.message
    })
  }
}




export default { checkCategory, checkExtra };