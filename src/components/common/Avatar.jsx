const Avatar = ({ children, className = '' }) => {
  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray-200 text-lg font-bold text-gray-700 ${className}`}
    >
      {children}
    </div>
  )
}

export default Avatar
