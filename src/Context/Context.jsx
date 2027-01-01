import { createContext ,useEffect,useState} from "react";

export const Store = createContext();
export const ContextProvider = ({children}) => {
    const [toggle, setToggle] = useState(true)
    const [form, setForm] = useState({})
    const [data, setData] = useState(()=>{
        let savedData = localStorage.getItem('save')
        return JSON.parse(savedData) || []
    })
    const [handleSearch, setHandleSearch] = useState(null)
    const [handleCategory, setHandleCategory] = useState(null)
    const [update, setUpdate] = useState(null)
    useEffect(()=>{
        localStorage.setItem('save',JSON.stringify(data))
    },[data])
    return (
        <Store.Provider value={{toggle,setToggle,form,setForm,data,setData,handleCategory,handleSearch,setHandleCategory,setHandleSearch,update,setUpdate}}>
            {children}
        </Store.Provider>
    )
}