const {Router} = require("express");
const adminRouter = Router();

adminRouter.post("/signup", function(req, res){
    res.json({
        message: "Admin signup endpoint"
    })
})

adminRouter.post("/signin", function(req, res){
    res.json({
        message : "Admin signin endpoint"
    })
})

adminRouter.post("/courses", function(req, res){
    res.json({
        message : "Admin create course endpoint"
    })
})

module.exports = {
    adminRouter: adminRouter
};