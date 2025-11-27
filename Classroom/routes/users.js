const express=require("express");
const router=express.Router();

// Index -route-users
router.get("/",(req,res)=>{
   res.send("Get all users");
    
})

// show -users
router.get("/:id",(req,res)=>{
    res.send("Get for user id")
})

// post -users
router.post("/",(req,res)=>{
    res.send("POST for users");
})


// delete-users
router.delete("/:id",(req,res)=>{
    res.send("Delete for users id")
})


module.exports=router;