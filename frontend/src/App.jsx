import React, {useState } from "react";
import axios from "axios";
import Spare_part from "./pages/Spare_part";
import Stock_in from "./pages/Stock_in";

function App(){

    const[data,setdata]=useState({email:"", password:""})
    const [page, setpage]=useState("");
    const [isLogdedIn, setisLoggdedIn]=useState(false);

    const logindata={
        email:"uwineza@gmai.com",
        password:"joyce123"
    }
    const handlechanges= (e)=>{
        setdata({...data,[e.target.name]:e.target.value})
    }
    const handlesubmit= async (e)=>{
        e.preventDefault();

        if(data.email === logindata.email && data.password ===logindata.password){
            setisLoggdedIn(true);
            alert("login sussefully")
        }
        else{
            setisLoggdedIn(false);
            alert("invald cridential")
        }
    }
    return(
        <div>
            {!isLogdedIn ? (
                <form onSubmit={handlesubmit}>
                    <input type="email" name="email" value={data.email} onChange={handlechanges} placeholder="your email" />
                    <input type="password" name="password" value={data.password} onChange={handlechanges} placeholder="your password" />
                    <button type="submit">login</button>
                </form>
            ):(
                <div>
                    <button onClick={()=>setpage("spare_part")}>Spare_part</button>
                    <button onClick={()=>setpage("stock_in")}>stock_in</button>
                    <button onClick={()=> setisLoggdedIn(false)}>logout</button>
                    {page ==="spare_part" && <Spare_part/>}
                    {page ==="stock_in" && <Stock_in/>}
                </div>
            )}
        </div>
    )
}
export default App