import Lastrightsection from "./lastsectionrightpart/Lastrightsection"


const Lasttsectionr=()=>{
    return(
        <div className="w-[94%] h-[59%] m-auto flex items-center justify-around">
            <div className="w-[50%] h-full m-2" >
                <div className="w-[100%] h-[60%] bg-white pt-[75px] ">
                    <div  className="w-[80%] h-[80%] bg-slate-200  m-auto flex items-center justify-center">
                        <h1 className="text-2xl font-bold">Chart</h1>
                    </div>

                </div>
                <div className="w-full h-[40%] bg-zinc-200 flex items-center justify-center" >
                    <div className="w-[44%] h-[120px] bg-white m-3 flex justify-center items-center">
                        <div className="w-[50px] h-[50px] bg-green-300 mr-[30px] rounded-full inline-flex items-center justify-center">
                            <i className="fa-solid fa-graduation-cap"></i>
                        </div>
                <div>
                     <h1 className="font-bold">25</h1>
                    <p>lecton left</p>
                </div>
                    </div>
                    <div className="w-[44%] h-[120px] bg-white m-3 flex justify-center items-center">
                        <div className="w-[50px] h-[50px] mr-[10px] bg-purple-400 rounded-full inline-flex items-center justify-center">
                            <i className="fa-regular fa-clock"></i>
                        </div>
                <div>
                     <h1 className="font-bold">139</h1>
                    <p>hours seend on lection</p>
                </div>
                    </div>

                </div>
            </div>
            <Lastrightsection/>
            
        </div>
    )
}
export default Lasttsectionr