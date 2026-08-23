const Input = ({ label, className = '', ...props }) => {
  return (
    <label
      className={`flex flex-col gap-1 text-sm font-medium text-gray-600 ${className}`}
    >
      {label}
      <input
        {...props}
        className="w-full rounded-xl border border-gray-300 px-3 py-2 text-base text-black outline-none focus:border-brand-red"
      />
    </label>
  )
}

export default Input
