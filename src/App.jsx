import Navbar from './Components/Navbar'
import Dashboard from './Components/Dashboard'
import Summary from './Components/Summary'
import Search from './Components/Search'
import StudentCard from './Components/StudentCard'
import { useContext } from 'react'
import { Store } from './Context/Context'
import AddStudent from './Components/AddStudent'

const App = () => {
  let {  toggle,data,handleSearch,handleCategory,setData,setToggle,setForm,setUpdate } = useContext(Store)
  let filterdata = data.filter((val,index)=>{
    let search = handleSearch!==null?handleSearch.trim().toLowerCase():'';
    let SearchMathes = val.name.toLowerCase().startsWith(search)
    let CategorySearch = handleCategory===null||handleCategory===val.course
    return SearchMathes && CategorySearch
  })
  let deletefn = (i)=>{
      setData(data.filter(val=>val.id!==i))
  }
  let updatefn = (i)=>{
    setToggle(pre=>!pre)
    setUpdate(i)
    setForm(data[i])
  }
  return (

    <div className="flex min-h-screen bg-[#f3f4fc]">

{ toggle?
      <main className="flex-1 min-w-0 ">
        <Navbar />
        <div className="p-8">
              <Dashboard />
              <Summary />
              <Search />
              
              {
            filterdata.length === 0 ?
                <h1 className='text-center text-2xl'>No Student Yet</h1>
                :
                <div className='flex flex-wrap justify-center gap-5'>
             {
             filterdata.map((val, index) =>
            <StudentCard key={val.id} val={val} index={index} deletefn={deletefn} updatefn={updatefn}/>
              )
            }
            </div>
             }
            </div>
      </main>
      : <AddStudent/>
      }
    </div>
  )
}

export default App
