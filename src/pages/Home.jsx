import assets from '../assets'
import StyledButton from '../components/button/StyledButton'
import StyledButtonAlt from '../components/button/StyledButtonAlt'
import { v4 as uuid } from 'uuid'
import { ref, set } from 'firebase/database'
import { database } from '../utils/firebase'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate()
  const teamId = uuid()

  const team_ref = ref(database, `games/${teamId}`)

  const handleSubmit = () => {
    localStorage.setItem('teamId', teamId)
    set(team_ref, {
      teamId,
      createdAt: Date.now(),
      round: 1,
      isFinisihed: false
    })

    navigate(`/${teamId}/setPlayer`)
  }

  const handleToHistory = () => {
    navigate('/history')
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-between px-6 py-8">
      <div className="flex w-full flex-col items-center gap-8">
        <h1 className="text-header">Card Score</h1>

        <img
          src={assets.images.homeImage}
          alt=""
          className="w-full max-w-[500px] object-contain"
        />
      </div>

      <div className="flex w-full flex-col gap-3">
        <StyledButton handleEvent={handleSubmit}>Start</StyledButton>
        <StyledButtonAlt handleEvent={handleToHistory}>History</StyledButtonAlt>
      </div>
    </div>
  )
}

export default Home
