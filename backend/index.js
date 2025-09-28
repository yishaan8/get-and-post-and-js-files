const express=require('express');
const app=express();

const PORT=8000;

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.get("/register",(req,res)=>{
    let {user,password}=req.query;
    res.send(`Welcome ${user}`)
});

app.post("/register",(req,res)=>{
    console.log(req.body);
    res.send("Standard post response");
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
