import { createContext, useState } from "react"
import Navbar from "../components/navbar/Navbar"
// import LastRleftsection from "../components/mainsection/rightsection/rightsection3part/lastsectionrightpart/LastRleftsection"
import Mainsection from "../components/mainsection/Mainsection"
import App from "../App"

export const GlobalContext=createContext()

const ContextApi=()=>{
    const [selecteduser,setselecteduser]=useState("")

    return (
        <>
        <GlobalContext value={{selecteduser,setselecteduser}}>
            <App/>
            <Navbar/>      
            <Mainsection/>
               


        </GlobalContext>
        

        </>

    )

}
export default ContextApi