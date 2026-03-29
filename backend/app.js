import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "secret123";

let users = [];
let tasks = [];
let id = 1;

function auth(req,res,next){
 const token = req.headers.authorization?.split(" ")[1];
 if(!token) return res.status(401).json({msg:"No token"});
 try{
   const decoded = jwt.verify(token, SECRET);
   req.user = decoded;
   next();
 }catch{
   res.status(401).json({msg:"Invalid token"});
 }
}

app.post('/api/v1/auth/register',(req,res)=>{
 const {username,password} = req.body;
 users.push({username,password});
 res.json({msg:"Registered"});
});

app.post('/api/v1/auth/login',(req,res)=>{
 const {username,password} = req.body;
 const user = users.find(u=>u.username===username && u.password===password);
 if(!user) return res.status(401).json({msg:"Invalid"});
 const token = jwt.sign({username}, SECRET,{expiresIn:"1h"});
 res.json({token});
});

app.get('/api/v1/tasks',auth,(req,res)=>res.json(tasks));

app.post('/api/v1/tasks',auth,(req,res)=>{
 const task = {id:id++, title:req.body.title};
 tasks.push(task);
 res.json(task);
});

app.put('/api/v1/tasks/:id',auth,(req,res)=>{
 const t = tasks.find(x=>x.id==req.params.id);
 if(!t) return res.status(404).json({msg:"Not found"});
 t.title = req.body.title;
 res.json(t);
});

app.delete('/api/v1/tasks/:id',auth,(req,res)=>{
 tasks = tasks.filter(t=>t.id!=req.params.id);
 res.json({msg:"Deleted"});
});

app.listen(5000,()=>console.log("Server running on 5000"));
