const Lefttsection = () => {
  return (
    <div className="w-[70px] h-full bg-slate-700 flex flex-col items-center justify-between">
      
      
      <div className="w-full flex flex-col items-center gap-6 pt-6">
        <span className="w-10 h-10 flex items-center justify-center  text-blue-500 rounded-md">
          <i className="fa-regular fa-folder"></i>
        </span>

        <span className="w-10 h-10 flex  bg-white items-center justify-center rounded-md text-blue-500">
          <i className="fa-solid fa-chart-simple"></i>
        </span>

        <span className="w-10 h-10 flex items-center justify-center rounded-md text-blue-500">
          <i className="fa-regular fa-envelope"></i>
        </span>

        <span className="w-10 h-10 flex items-center justify-center rounded-md  text-blue-500">
          <i className="fa-regular fa-file"></i>
        </span>
      </div>

      
      <div className="pb-6">
        <span className="w-10 h-10 flex items-center justify-center rounded-md text-blue-500">
          <i className="fa-solid fa-gear"></i>
        </span>
      </div>
    </div>
  )
}

export default Lefttsection