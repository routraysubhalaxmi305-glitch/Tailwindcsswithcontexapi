import { useContext } from "react"

// import { GlobalContext } from "../../contexapi/ContextApi"
import { GlobalContext } from "../../App"


const Navbar = () => {
  const {selecteduser} =useContext(GlobalContext)
  return (
    <nav className="w-[80%] h-[64px] m-auto bg-white border-b flex items-center ">
      
     
      <div className="w-[65%] h-full flex items-center  gap-4">
        
       
        <div className="w-[9%] h-[100%] flex items-center justify-center  bg-purple-600 text-white mr-[290px]">
          <i className="fa-solid fa-leaf text-xl"></i>
        </div>

       
        <div className="flex-1 flex items-center">
          <div className="w-[300px] h-[36px] border rounded-full px-4 flex items-center text-gray-600 ">
            <input
              type="text"
              placeholder="Quick Search"
              className="w-full bg-transparent outline-none text-sm  "
            />
          </div>
        </div>
      </div>

     
      <div className="w-[35%] h-full flex items-center justify-end gap-6">
        
       
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h1 className="text-sm font-semibold leading-tight">
              {selecteduser?<p>{selecteduser.login}</p>:(<p>active user</p>)}
            </h1>
            <p className="text-xs text-gray-500">
              Computer Programmer
            </p>
          </div>

          {selecteduser?(<div className="w-[36px] h-[36px] rounded-full border flex items-center justify-center">
            <img className="rounded-full" src={selecteduser.avatar_url} alt="xyz" />
          </div>):( <i className="fa-solid fa-bell"></i>)}

          <i className="fa-solid fa-angle-down text-gray-600"></i>
        </div>

       
        <div className="flex items-center gap-4 text-gray-600">
          <i className="fa-solid fa-bell"></i>
          <i className="fa-solid fa-arrow-right-to-bracket"></i>
        </div>
      </div>
    </nav>
  )
}

export default Navbar