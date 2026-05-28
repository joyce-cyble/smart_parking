import React, { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Spare_part(){
   
    const [data, setdat] = useState({
      name:"",
      category:"",
      Quantity:"",
      unitprice:"",
      totalprice:"" 
    })
    const [servicese, setSetvices]=useState([]);

    useEffect(()=>{
        fetchServices();
    },[])

    const fetchServices= async (id)=>{
        const respond= await axios.get(`http://localhost:5000/spart_part/${id}`);
        setSetvices(respond.data)
    }
    const handlechanges= (e) => {
        setdat({...data,[e.target.name]:e.target.value})
}

const handlederete= async(id)=>{
    const reqsd= await axios.delete(`http://localhost:5000/spart_part/${id}`)
    setSetvices(reqsd.data.data)
}
const handlesubmit= async (e)=>{
    e.preventDefault();
    await axios.post("http://localhost:5000/spart_part",data);
}

const handleedite= (item)=>{
    setdat(item)
}
const handleupdate= async (id)=>{
    await axios.put(`http://localhost:5000/spart_part/${data.id}`,data)

    fetchServices();
}
return(
    <div>
        <form onSubmit={handlesubmit}>
            <input type="text" name="name" value={data.name} onChange={handlechanges} placeholder="name" />
            <input type="text" name="category" value={data.category} onChange={handlechanges} placeholder="category"/>
            <input type="text" name="Quantity" value={data.Quantity} onChange={handlechanges} placeholder="Quantity"/>
            <input type="number" name="unitprice" value={data.unitprice} onChange={handlechanges} placeholder="unitprice"/>
            <input type="number" name="totalprice" value={data.totalprice} onChange={handlechanges} placeholder="totalprice"/>
            <button type="submit">send</button>
        </form>
        <table border="3">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>category</th>
                    <th>Quantity</th>
                    <th>unitprice</th>
                    <th>totalprice</th>
                    <th>action</th>
                </tr>
            </thead>
            <tbody>
                {servicese.map((i)=>(
                    <tr key={i.id}>
                        <td>{i.id}</td>
                        <td>{i.name}</td>
                        <td>{i.category}</td>
                        <td>{i.Quantity}</td>
                        <td>{i.unitprice}</td>
                        <td>{i.totalprice}</td>
                        <td><button onClick={()=> handlederete(i.id)}>delete</button>
                        <button onClick={()=> handleedite(i)}>Update</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
)
}
export default Spare_part