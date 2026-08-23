const StyledButtonAlt = ({ handleEvent, children }) => {
  return (
    <button
      type="button"
      onClick={handleEvent}
      className="w-full rounded-full border-2 border-black px-4 py-3 text-base font-semibold text-black transition-colors hover:border-brand-red hover:text-brand-red active:scale-95"
    >
      {children}
    </button>
  )
}

export default StyledButtonAlt
