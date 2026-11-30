 function errorHandler(error, req, res, next){

  console.error();

  return res.status(500).json({
    success: false,
    message:"Internal server error"
  })

}

export default errorHandler 


// From here we have to import it ot the app.js file and dp app.use(errorHandler), amke sure to put this at the last since express routes are checked and iplemented from the top to the bottom

// In the file such as budget.controller.js
// We can import it and do this----> async createBudget(req, res, next){}
// And in the catch(error){ just do next(error)}