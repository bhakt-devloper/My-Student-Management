
import { useContext, useEffect } from "react"
import { Store } from "../Context/Context"
import { useForm } from 'react-hook-form'

const AddStudent = () => {
  let { setToggle, form, data, setData, update, setUpdate, setForm } = useContext(Store)
  let { register, reset, formState: { errors }, handleSubmit } = useForm()
  const getBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });
};
  useEffect(() => {
    if (update !== null) {
      reset(form)
    } else {
      reset()
    }
  }, [form, update, reset])
  let formSubmit =async (user) => {
    let imageurl = user.image?.[0] instanceof File ? await getBase64(user.image[0]) : data[update]?.image
    if (update !== null) {
      setData(pre => {
        return pre.map((val, index) => {
          if (update === index) return { ...val, ...user, image: imageurl }
          return val
        })
      })
      setUpdate(null)
    } else {
      setData(pre => [...pre, { ...user, id: crypto.randomUUID(), image: imageurl }])
    }
    reset()
    setToggle(pre => !pre)
  }

  console.log(data);

  return (
    <div className=" w-90 lg:w-150 mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-sm my-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">
            Add New Student
          </h2>

          <p className="text-slate-500 mb-7">
            Enter student details below
          </p>
        </div>

        <h1 onClick={() => {
          setToggle(pre => !pre)
          setForm({})
          setUpdate(null)
          reset()
        }} className="text-2xl mb-7 cursor-pointer">✖</h1>
      </div>

      <form onSubmit={handleSubmit(formSubmit,(errors)=>console.log(errors)
      )} className="flex flex-col gap-3">

        <label className="font-semibold">Full Name</label>
        <div className="flex flex-col">
          <input
            {...register('name', {
              required: 'please enter your name',
              minLength: {
                value: 4,
                message: 'do not enter below of 4 character'
              },
              maxLength: {
                value: 20,
                message: 'do not enter above of 20 character'
              }
            })}
            type="text"
            placeholder="Enter full name"
            className="border border-slate-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
          {errors.name && <p className="text-red-600">{errors.name.message}</p>}
        </div>
        <label className="font-semibold">Email Address</label>
        <div className="flex flex-col">
          <input
            {...register('email', {
              required: 'please enter your email',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'please enter valid email'
              }
            })}
            type="email"
            placeholder="Enter email address"
            className="border border-slate-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
          {errors.email && <p className="text-red-600">{errors.email.message}</p>}
        </div>
        <label className="font-semibold">Phone Number</label>
        <div className="flex flex-col">
          <input
            {...register('mobile', {
              required: 'please enter number',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'please enter valid 10 digit number'
              }
            })}
            type="text"
            placeholder="Enter phone number"
            className="border border-slate-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
          {errors.mobile && <p className="text-red-600">{errors.mobile.message}</p>}
        </div>
        <label className="font-semibold">Course</label>
        <div className="flex flex-col">
          <select {...register('course', {
            required: 'please select your course'
          })} className="border border-slate-300 p-3 rounded-lg">
            <option value=''>Select Course</option>
            <option value='BTech'>BTech</option>
            <option value='BCA'>BCA</option>
            <option value='MCA'>MCA</option>
          </select>
          {errors.course && <p className="text-red-600">{errors.course.message}</p>}
        </div>
        <label className="font-semibold">Gender</label>
        <div className="flex flex-col">
          <select {...register('gender', {
            required: 'please select gender'
          })} className="border border-slate-300 p-3 rounded-lg">
            <option value="">Select Gender</option>
            <option value='Male'>Male</option>
            <option value='Female'>Female</option>
            <option value='Other'>Other</option>
          </select>
          {errors.gender && <p className="text-red-600">{errors.gender.message}</p>}
        </div>
        <label className="font-semibold">Address</label>
        <div className="flex flex-col">
          <textarea
            {...register('address', {
              required: 'please enter your address',
              minLength: {
                value: 10,
                message: 'do not enter below of 10 character'
              }
            })}
            placeholder="Enter address"
            className="border border-slate-300 p-3 rounded-lg min-h-24"
          />
          {errors.address && <p className="text-red-600">{errors.address.message}</p>}
        </div>

        {/* Profile Image */}
        <label className="font-semibold">Profile Image</label>
        <div className="flex flex-col">
          <input
            {...register('image', {
              required: update===null?'please select image':false
            })}
            type="file"
            accept="image/*"
            className="border border-slate-300 p-3 rounded-lg outline-none focus:border-blue-500"
          />
          {errors.image && <p className="text-red-600">{errors.image.message}</p>}
        </div>

        <div className="flex justify-end gap-3 mt-5">
          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
            {update !== null ? 'Update Student' : 'Add Student'}
          </button>
        </div>

      </form>
    </div>
  )
}

export default AddStudent
