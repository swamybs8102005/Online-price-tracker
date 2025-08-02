import express from "express";
import axios from "axios";
import cors from 'cors'
const app=express();
const port=8000 
app.use(express.json());
app.use(cors());
app.get('/',(req,res)=>{
    res.send('Api is working');
})
app.listen(port,()=>{
    console.log(`Server running in port number ${port}`);
})