const express= require("express");
const db= require("../db");
const route= express.Router();

route.post("/",(req,res)=>{
    const { StockinQuantity,StockinDate}=req.body;
    const sql=`INSERT INTO Stock_in(StockinQuantity,StockinDate) VALUES(?,?)`;

    db.query(sql,[StockinQuantity,StockinDate],(err,result)=>{
        if(err){
            res.status(500).json({message:"err to inert data"})
        }
        else{
            res.status(200).json({message:"data are inserte sucessfully"})
        }
    })
})

route.get("/:id",(req,res)=>{

    const {id}=req.params.id;
    const sql=`SELECT * FROM Stock_in`
    db.query(sql,[id],(err,result)=>{
        if(err){
            res.status(500).json({message:"err to fetch data"})
        }
        else{
            res.status(200).json(result)
        }
    })
});

route.delete("/:id",(req,res)=>{
    const {id}=req.params;

    const sql=`DELETE FROM Stock_in WHERE id=?`
    db.query(sql, [id],(err,result)=>{
        if(err){
            res.status(500).json({message:"err to deter data",err})
        }
        else{
            res.status(200).json({message:"data dereted succefull",result})
        }
    })
})

route.put("/:id",(req,res)=>{
    const {id}=req.params;
    const {StockinQuantity,StockinDate}=req.body;
    db.query(sql,[id,StockinQuantity,StockinDate],(err,result)=>{
        if(err){
            res.send("err to update",err)
        }
        else{
            res.send("update ok",result)
        }
    })
})
module.exports=route