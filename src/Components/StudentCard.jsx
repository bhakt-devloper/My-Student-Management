
import React from 'react'

const StudentCard = ({val,index,deletefn,updatefn}) => {
  return (
    <div className="w-80  bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">

      {/* Student Image */}
      <div className="w-full h-52 bg-gray-100">
        <img
          src={val.image}
          alt="Student"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Student Details */}
      <div className="p-5">

        <div className="mb-5">
          <h2 className="text-xl font-bold text-gray-800">
            {val.name}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Student Profile
          </p>
        </div>

        <div className="space-y-4">

          {/* Email */}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">
              Email Address
            </p>
            <p className="text-sm text-gray-700 break-all mt-1">
              {val.email}
            </p>
          </div>

          {/* Phone */}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">
              Phone Number
            </p>
            <p className="text-sm text-gray-700 mt-1">
              {val.mobile}
            </p>
          </div>

          {/* Course and Gender */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">
                Course
              </p>
              <p className="text-sm text-gray-700 mt-1">
                {val.course}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400 font-semibold uppercase">
                Gender
              </p>
              <p className="text-sm text-gray-700 mt-1">
                {val.gender}
              </p>
            </div>

          </div>

          {/* Address */}
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">
              Address
            </p>
            <p className="text-sm text-gray-700 mt-1 leading-relaxed">
              {val.address}
            </p>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button onClick={()=>updatefn(index)} className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg text-sm font-medium">
            Edit
          </button>

          <button onClick={()=>deletefn(val.id)} className="flex-1 bg-red-800 text-white py-2.5 rounded-lg text-sm font-medium">
            Delete
          </button>
        </div>

      </div>
    </div>
  )
}

export default StudentCard
