import axios from "axios"
import { useContext, useEffect, useState } from "react"
//  import { GlobalContext } from "../../../../../contexapi/ContextApi"
import { GlobalContext } from "../../../../../App"


const LastRleftsection=()=>{
    const [users,setuser]=useState([])
    const {setselecteduser}=useContext(GlobalContext)
    const fdata=async ()=>{
        const {data}=await axios.get("https://api.github.com/users")
        setuser(data)
    }
    useEffect(()=>{
        fdata()

    },[])
    console.log(users);
    

    return(
        <div className="w-[50%] h-[100%] m-2 rounded-md">
      
      <div className="h-full overflow-y-auto bg-white">
        <table className="w-full border-collapse">
          <thead className="sticky  top-0 ">
            <tr>
              <th className="border p-2">Avatar</th>
              <th className="border p-2">Login</th>
              <th className="border p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((ele) => (
              <tr key={ele.id} className="border">
                <td className="p-2 text-center">
                  <img
                    src={ele.avatar_url}
                    className="w-10 h-10 rounded-full mx-auto"
                    alt={ele.login}
                  />
                </td>
                <td className="p-2 text-center">{ele.login}</td>
                <td className="p-2 text-center">
                  <button onClick={()=>setselecteduser(ele)} className="px-2 py-1 bg-black text-white rounded">
                    Set
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

       
    )

}
export default LastRleftsection