function FormField({ name, label, type, register, error, requiredMessage, minLength ,maxLength}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor={name}>
        {label}
      </label>
      <input
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        id={name}
        type={type}
        {...register(name, {
          required: requiredMessage,
          minLength,
          maxLength,
        })}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  )
}

export default FormField
