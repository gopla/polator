const StyledButton = ({ handleEvent, children, disabled }) => {
  return (
    <button
      type="button"
      onClick={handleEvent}
      disabled={disabled}
      className="w-full rounded-full bg-brand-red px-4 py-3 text-base font-semibold text-white transition-colors hover:enabled:bg-black active:enabled:scale-95 disabled:opacity-50"
    >
      {children}
    </button>
  )
}

export default StyledButton
