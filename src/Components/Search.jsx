import { useContext } from "react"
import { Store } from "../Context/Context"

const Search = () => {
  let {setHandleSearch,setHandleCategory} = useContext(Store)
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_auto] gap-5 mb-7">

      <input
        onChange={(e)=>setHandleSearch(e.target.value)}
        type="text"
        placeholder="⌕  Search by name..."
        className="w-full p-4 rounded-xl border border-slate-300 bg-white outline-none focus:border-blue-500"
      />

      <select onChange={(e)=>{
        if('All Courses'!==e.target.value)setHandleCategory(e.target.value)
        else setHandleCategory(null)}} className="w-full p-4 rounded-xl border border-slate-300 bg-white outline-none focus:border-blue-500">
        <option>All Courses</option>
        <option>BTech</option>
        <option>BCA</option>
        <option>MCA</option>
      </select>

      

    </div>
  )
}

export default Search
