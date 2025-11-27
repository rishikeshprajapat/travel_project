const express=require("express");
const app=express();
const session=require("express-session");
const flash=require("connect-flash");
const path=require("path");

const users=require("./routes/users.js");
const posts=require("./routes/posts.js");


app.use(flash());
// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions={
    secret:"mysupersecretstring",
   resave:false,
   saveUninitialized:true,
};
app.use(session(sessionOptions));

app.use((req,res,next)=>{
    res.locals.errorMsg=req.flash("error");
    res.locals.successMsg=req.flash("success");
    next();
})

app.get("/test",(req,res)=>{
    res.send("test successful!");
})

app.get("/request",(req,res)=>{
    if(req.session.count){
        req.session.count++;
    }else{
        req.session.count=1;
    }
    res.send(`You send a request ${req.session.count}`);
})


app.get("/register",(req,res)=>{
    let {name="Anonymus"}=req.query;
    req.session.name=name;
    // res.send(name);
    if(name==="Anonymus"){
        req.flash("error","User not registered!");
    }else{
        req.flash("success","User registered successful!");
    }
    res.redirect("/hellow")
})
app.get("/hellow",(req,res)=>{

   //  console.log(req.flash("success"));
    // res.locals.successMsg=req.flash("success");
    //  res.locals.errorMsg=req.flash("error"); //write the middleware bcz this is not made bulky
    
    res.render("page.ejs",{name:req.session.name});

})


app.listen(3000,()=>{
    console.log("Server is on Port 3000");  
}) 