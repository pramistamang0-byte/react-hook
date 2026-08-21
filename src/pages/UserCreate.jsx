import { useForm } from "react-hook-form"
import FormField from '../components/shared/FormField'
import { useMutation } from "@tanstack/react-query"
import { createUser } from "../api/user.api"
import toast from "react-hot-toast"
import { Navigate } from "react-router"


//react toast and react hot toast

const fields = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    requiredMessage: 'Name is required',
    minLength: {
      value: 3,
      message: 'Name must be at least 3 characters',
    },
    maxLength: {
      value: 30,
      message: 'Name must be  less than 30 characters',
    },
  },
  {
    name: 'username',
    label: 'Username',
    type: 'text',
    requiredMessage: 'Username is required',
    minLength: {
      value: 3,
      message: 'Username must be at least 3 characters',
    },
    maxLength: {
        value :30,
        message: 'Username must be less than 30 characters',
    }
  },
  { name: 'email', label: 'Email', type: 'email', requiredMessage: 'Email is required' },
  { name: 'phone', label: 'Phone', type: 'tel', requiredMessage: 'Phone is required' },
]

function UserCreate() {


  const createUserMutation = useMutation({
  mutationFn: createUser,

  onSuccess: (data) => {
    console.log("User created successfully:", data)
    toast.success("sucess");
  },

  onError: (error) => {
    console.log("Error:", error)
    toast.error("err");
  },
})

    // manually
    {/* <FormField
    label="Name"
    name="name"
    register={register}
    error={errors.name}
    /> */}

    //or 
    //using map

    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
//   
  function onSubmit(data){
    console.log(data)
    createUserMutation.mutate(data)
  }

  return (
    <form className="mx-auto max-w-lg space-y-5 rounded-lg bg-white p-6 shadow-sm" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold text-slate-900">Create user</h1>

      {fields.map((field) => (
        <FormField
          key={field.name}
          {...field}
          register={register}
          error={errors[field.name]}
        />
      ))}

      <button
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={createUserMutation.isPending}
        type="submit"
      >
        {createUserMutation.isPending ? 'Saving...' : 'Save user'}
      </button>
    </form>
  )
}

export default UserCreate