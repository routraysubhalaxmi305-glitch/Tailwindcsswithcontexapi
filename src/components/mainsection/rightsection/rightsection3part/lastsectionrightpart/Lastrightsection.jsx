import LastRleftsection from "./LastRleftsection"

const Lastrightsection=()=>{
    return(
        <div className="w-[50%] h-full m-2 flex items-center justify-center">
            <LastRleftsection/>
            <div className="w-[50%] h-[100%] bg-white m-2 ">
                 <h1 className="mt-[12px] ml-[2px] font-serif">What are your top campaigns?</h1>
               
                <div className="w-[90%] h-[70%] mt-[40px] m-auto bg-slate-200 text-center flex items-center justify-center " >
                   <h1 className="text-2xl font-bold">Charts</h1> 
                </div>
            </div>
           
        
        </div>
    )
}
export default Lastrightsection