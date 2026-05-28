const express= require('express');
const cors= require("cors");
const port=5000;
const app=express();
 
app.use(cors());
app.use(express.json());

const Spare_Part=require("./routes/spare_part");
const Stock_in=require("./routes/stock_in");

app.use("/spart_part",Spare_Part);
app.use("/stock_in", Stock_in);
app.listen(port,()=>{
    console.log(`http://localhost:${port}`)
});