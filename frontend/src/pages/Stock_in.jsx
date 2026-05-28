import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";


function Stock_in(){
 
    const[data, setdata]=useState({
        StockinQuantity:"",
        StockinDate:""
    });

    const [servicese, setServicese]=useState([]);

    useEffect(()=>{
        fetchServices();
    },[]);

    const fetchServices= async (id)=>{
        const respond= await axios.get(`http://localhost:5000/stock_in/${id}`)

        setServicese(respond.data);
    }
    const handledelete= async (id)=>{
        const respond= await axios.delete(`http://localhost:5000/stock_in/${id}`)

        setServicese(respond.data.data)
    }
    const hadleedit= (item)=>{
        setServicese(item)
    }
    const handleupdate= async (id)=>{
        await axios.put(`http://localhost:5000/stock_in/${id}`)
    }
    const handlechange= (e)=>{
        setdata({...data,[e.target.name]: e.target.value})
    }
    const handlesubmit= async (e)=>{
        e.preventDefault();
        await axios.post("http://localhost:5000/stock_in",data)

        setdata({StockinQuantity:"",
        StockinDate:""})

        fetchServices()
    }

    return(
        <div>
            <form onSubmit={handlesubmit}>
                <input type="number" name="StockinQuantity" value={data.StockinQuantity} onChange={handlechange} placeholder="StockinQuantity"/>
                <input type="date" name="StockinDate" value={data.StockinDate} onChange={handlechange}  placeholder="StockinDate"/>
                <button type="submit">send</button>
            </form>
             <table border="2">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>StockinQuantity</th>
                        <th>StockinDate</th>
                        <th>ACTION</th>
                    </tr>
                </thead>
                <tbody>
                    {servicese.map((i)=>(
                        <tr key={i.id}>
                            <td>{i.id}</td>
                            <td>{i.StockinQuantity}</td>
                            <td>{i.StockinDate}</td>
                            <td>
                                <button onClick={()=> handledelete(i.id)}>derete</button>
                                <button onClick={()=> hadleedit(i.item)}>update</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
        </div>
    )
}
export default Stock_in