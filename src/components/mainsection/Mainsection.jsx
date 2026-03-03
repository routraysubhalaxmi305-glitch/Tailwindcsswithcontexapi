import Lefttsection from "./leftsection/Leftsection"
import Rightsection from "./rightsection/Rightsection"

const Mainsection=()=>{
    return(
        <div className="w-[80%] h-[90%] m-auto flex ">
            <Lefttsection/>
            <Rightsection/>
        </div>
    )
}
export default Mainsection