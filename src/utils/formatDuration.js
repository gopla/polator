export const formatDuration = (ms) => {
  if (!ms || ms < 0) return '—'

  const totalSeconds = Math.floor(ms / 1000)
  if (totalSeconds < 60) {
    return `${totalSeconds} second${totalSeconds === 1 ? '' : 's'}`
  }

  const totalMinutes = Math.floor(totalSeconds / 60)
  if (totalMinutes < 60) {
    return `${totalMinutes} minute${totalMinutes === 1 ? '' : 's'}`
  }

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  const hoursPart = `${hours} hour${hours === 1 ? '' : 's'}`
  if (minutes === 0) return hoursPart
  return `${hoursPart} ${minutes} minute${minutes === 1 ? '' : 's'}`
}
