const Midsectionr=()=>{
    return(
        <div className="w-[94%] h-[25%] m-auto flex items-center justify-evenly">
            <div className="w-[22%] h-[120px] bg-white p-2 flex justify-center items-center">
                <div className="w-[50px] h-[50px] bg-amber-200 mr-[30px] rounded-full inline-flex items-center justify-center">
                    <i class="fa-solid fa-people-group">
                        </i></div>
                <div>
                     <h1 className="font-bold">89562</h1>
                    <p>Daily uniqe visitor</p>
                </div>
            </div>
            <div className="w-[22%] h-[120px] bg-white p-2 flex justify-center items-center">
                <div className="w-[50px] h-[50px] bg-slate-400 mr-[30px] rounded-full inline-flex items-center justify-center ">
                    <i class="fa-solid fa-arrow-trend-up"></i>
                </div>
                <div className="">
                    <h1 className="font-bold">17.6%</h1>
                    <p>Ctr</p>
                </div>
            </div>
            <div className="w-[22%] h-[120px] bg-white p-2 flex justify-center items-center">
                <div className="w-[50px] h-[50px] bg-red-500  mr-[10px] rounded-full inline-flex items-center justify-center">
                    <i class="fa-solid fa-arrow-trend-down"></i>
                </div>
                <div>
                     <h1 className="font-bold">32m 45s (-32%)</h1>
                    <p>Avarage engagment time</p>
                </div>
            </div>
            <div className="w-[22%] h-[120px]  bg-white p-2 flex justify-center items-center">
                <div className="w-[50px] h-[50px] bg-indigo-400 mr-[40px] rounded-full inline-flex items-center justify-center">
                    <i className="fa-solid fa-book-open"></i>
                </div>
                <div>
                     <h1 className="font-bold">98646</h1>
                    <p>event count</p>
                </div>
            </div>
            
        </div>
    )
}
export default Midsectionr