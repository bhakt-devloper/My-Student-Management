import { useContext } from "react"
import { Store } from "../Context/Context"

const Summary = () => {
  let {data} = useContext(Store)
  let boys = data.filter(val=>val.gender==='Male').length
  let girls = data.filter(val=>val.gender==='Female').length
  let btech = data.filter(val=>val.course==='BTech').length
  let mca = data.filter(val=>val.course==='MCA').length
  let bca = data.filter(val=>val.course==='BCA').length
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-blue-100 border border-blue-200">
        <div className="text-4xl bg-blue-200 p-4 rounded-full">👥</div>
        <div>
          <h2 className="text-3xl font-bold">{data.length}</h2>
          <p className="text-slate-600">Total Students</p>
        </div>
      </div>

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-green-100 border border-green-200">
        <div className="text-4xl bg-green-200 p-4 rounded-full">✔</div>
        <div>
          <h2 className="text-3xl font-bold">{boys}</h2>
          <p className="text-slate-600">Boys</p>
        </div>
      </div>

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-pink-100 border border-pink-200">
        <div className="text-4xl bg-pink-200 p-4 rounded-full">👩</div>
        <div>
          <h2 className="text-3xl font-bold">{girls}</h2>
          <p className="text-slate-600">Girls</p>
        </div>
      </div>

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-purple-100 border border-purple-200">
        <div className="text-4xl bg-purple-200 p-4 rounded-full">📚</div>
        <div>
          <h2 className="text-3xl font-bold">{btech}</h2>
          <p className="text-slate-600">BTech</p>
        </div>
      </div>

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-gray-100 border border-purple-200">
        <div className="text-4xl bg-gray-200 p-4 rounded-full">📚</div>
        <div>
          <h2 className="text-3xl font-bold">{bca}</h2>
          <p className="text-slate-600">BCA</p>
        </div>
      </div>

      <div className="flex items-center gap-5 p-5 rounded-2xl bg-orange-100 border border-purple-200">
        <div className="text-4xl bg-orange-200 p-4 rounded-full">📚</div>
        <div>
          <h2 className="text-3xl font-bold">{mca}</h2>
          <p className="text-slate-600">MCA</p>
        </div>
      </div>
    </div>
  )
}

export default Summary
