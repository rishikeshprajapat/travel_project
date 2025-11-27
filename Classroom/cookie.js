const express=require("express");
const app=express();
const cookieParser=require("cookie-parser");


const users=require("./routes/users.js");
const posts=require("./routes/posts.js");

//--------cookies -------PART--------------
app.use(cookieParser("secretcode"))
app.get("/getsignedcookie",(req,res)=>{
    res.cookie("made-in","India",{signed:true});
    res.send("signed cookie send");

})
   //  console.log(req.cookies);  //-->>unsigned cookies
  app.get("/verify", (req, res) => {
    // console.log(req.cookies);
    console.log(req.signedCookies);
    res.send("verified!");
});


app.get("/",(req,res)=>{
    console.dir(req.cookies);
    
    res.send("Hi, I am root!")
})

app.use("/users",users);
app.use("/posts",posts);

app.get("/getcookies",(req,res)=>{
    res.cookie("greet","hellow");
   res.cookie("jai","nameste");
    res.send("send you some cookies!")
})
// cookie-parser
app.get("/greet", (req, res) => {
    let { name = "anonymous" } = req.cookies;
    res.send(`Hi! ${name}`);
});




app.listen(3000,()=>{
    console.log("Server is on Port 3000");  
}) 