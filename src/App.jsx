
import { createContext } from "react"
import Mainsection from "./components/mainsection/Mainsection"
import Navbar from "./components/navbar/Navbar"
import { useState } from "react"
// import LastRleftsection from "./components/mainsection/rightsection/rightsection3part/lastsectionrightpart/LastRleftsection"

//  import ContextApi from "./contexapi/ContextApi"
export const GlobalContext=createContext()


const App=()=>{
    
    
   
        const [selecteduser,setselecteduser]=useState(null)

    
        
    return(
        <div className="w-screen h-screen bg-black">

           
             
                
            
            <GlobalContext value={{selecteduser,setselecteduser}}>
                 <Navbar/>
                 <Mainsection/>
                

            </GlobalContext>
               

           
        
        </div>
    )
}
export default App