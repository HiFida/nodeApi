import express from "express";
import mongoose from "mongoose";

const app = express();

app.get("/" ,(req,res)=>{
      res.send("Nice Working")
})

mongoose.connect("mongodb://localhost:27017/",{
      dbName: "nodeapi",
})
.then(() => console.log("Database Connected"))
.catch((e) => console.log(e));





// app.get("/user", (req,res)=>{
//       res.json({
//             succes:"true",
//             alfa:[]
//       }
//       )
// })


const scema =new mongoose.Schema({
      name:String,
      email:String,
      password:String
})

const user= mongoose.model("User", scema);

app.post("/user/new", async(req,res)=>{
      await user.create({
            name:"beta",
            email:"beta@gmail.com",
            password:"password",
      },
      {
            name:"betaa2",
            email:"beta@gmail.com",
            password:"password",
      }
      );

      res.json({
            success:true,
            message:"registered successfully",
      })
})

app.listen(4000,()=>{
     console.log( "Server is working");
})