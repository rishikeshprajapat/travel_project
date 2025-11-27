const express=require("express");
const router=express.Router();

// -----POSTs
// Index-posts
router.get("/",(req,res)=>{
   res.send("Get all posts");
})

router.get("/:id",(req,res)=>{
    res.send("Get for posts id")
})

router.post("/",(req,res)=>{
    res.send("POST for posts");
})

router.delete("/:id",(req,res)=>{
    res.send("Delete for posts id")
})

module.exports=router;