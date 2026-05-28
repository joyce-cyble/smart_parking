const express= require("express");
const db= require("../db");

const route= express.Router();

route.post("/",(req,res)=>{
    const {name,category,Quantity,unitprice,totalprice}=req.body;
    const sql= `INSERT INTO Spare_Part(name,category,Quantity,unitprice,totalprice) VALUES (?,?,?,?,?)`
    db.query(sql,[name,category,Quantity,unitprice,totalprice],(err,result)=>{
        if(err){
            res.send("err to send data",err)
        }
        else{
            res.send("data are inserted sucessuflly",result)
        }
    })
});

route.get("/:id",(req,res)=>{
    const {id}=req.params.id;
    const sql=`SELECT * FROM Spare_Part`;

    db.query(sql,[id],(err,result)=>{
        if(err){
            res.send("err to select",err)
        }
        else{
            res.send(result)
        }
    })
})
route.delete("/:id",(req,res)=>{
    const {id}=req.params;
    const sql= ` DELETE FROM Spare_Part WHERE id=? `

    db.query(sql,[id],(err, result)=>{
        if(err){
            res.send("delete is err",err)
        }
        else{
            res.send(result)
        }
    })
})
route.put("/:id",(req,res)=>{
    const {id}= req.params;
    const {name,category,Quantity,unitprice,totalprice}=req.params;

    const sql=` UPDATE Spare_Part SET name="?",category="?",Quantity="?",unitprice="?",totalprice="?" WHERE id="?"`
    db.query(sql,[id,name,category,Quantity,unitprice,totalprice],(err,result)=>{

        if(err){
            res.send("update err",err)
        }
        else{
            res.send(result)
        }
    })
})
module.exports=route