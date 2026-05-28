const mysql= require("mysql2");

const db= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"SIMS"
});
 if(db){
    console.log("database conected")
 }
 else{
    console.log("conection is not ok")
 }
 module.exports=db;