import { useContext } from "react"
import { Store } from "../Context/Context"

const Navbar = () => {
    let {setToggle} = useContext(Store)
  return (
    <header className="h-17 fixed w-full bg-white border-b border-slate-200 flex justify-between items-center px-8 ">
        <div>
            <h1 className="text-3xl font-semibold text-blue-600">Student</h1>
        </div>
        <button onClick={()=>setToggle(pre=>!pre)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-2 rounded-xl">
        ＋ Add
      </button>
    </header>
  )
}

export default Navbar
