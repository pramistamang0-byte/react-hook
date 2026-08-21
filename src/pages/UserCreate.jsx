import React from 'react'
import { useForm } from "react-hook-form"

function UserCreate() {

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
//   const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data)

  function onSubmit(data){
    console.log(data)
  }

  console.log(errors)

  return (
    <form className="mx-auto max-w-lg space-y-5 rounded-lg bg-white p-6 shadow-sm" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold text-slate-900">Create user</h1>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
          Name
        </label>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          id="name"
          name="name"
          type="text"
          {...register("name" , {required : "Name is required"})}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="username">
          Username
        </label>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          id="username"
          name="username"
          type="text"
          {...register("username" , {required : "username is required"})}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
          Email
        </label>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          id="email"
          name="email"
          type="email"
          {...register("email" , {required : "Email is required"})}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="phone">
          Phone
        </label>
        <input
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          id="phone"
          name="phone"
          type="number"
          {...register("phone" , {required : "Phone is required"})}
        />
      </div>

      <button
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        type="submit"
      >
        Save user
      </button>
    </form>
  )
}

export default UserCreate