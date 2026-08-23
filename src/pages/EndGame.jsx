import { useNavigate, useOutletContext } from 'react-router-dom'
import StyledButton from '../components/button/StyledButton'
import StyledButtonAlt from '../components/button/StyledButtonAlt'
import Avatar from '../components/common/Avatar'
import MatchDetails from '../components/common/MatchDetails'
import { ref, set, update } from 'firebase/database'
import { v4 as uuid } from 'uuid'
import { database } from '../utils/firebase'

const EndGame = () => {
  const [team, team_ref] = useOutletContext()
  const navigate = useNavigate()
  const teamId = uuid()
  const endPlayer =
    team?.endCondition === 'win'
      ? team?.players?.filter((player) => player.score >= 500)[0]
      : team?.players?.filter((player) => player.score <= -500)[0]

  const newTeam_ref = ref(database, `games/${teamId}`)

  const handlePlayAgain = () => {
    update(team_ref, { endPlayer })

    set(newTeam_ref, {
      teamId,
      createdAt: Date.now(),
      round: 1,
      isFinisihed: false,
      players: team?.players?.map((player) => ({
        ...player,
        score: 0
      }))
    })

    localStorage.setItem('teamId', teamId)
    navigate(`/${teamId}/play`)
    return
  }

  const handleNewGame = () => {
    update(team_ref, { endPlayer })

    set(newTeam_ref, {
      teamId,
      createdAt: Date.now(),
      round: 1,
      isFinisihed: false
    })

    localStorage.setItem('teamId', teamId)
    navigate(`/${teamId}/setPlayer`)
    return
  }

  const handleHistory = () => {
    update(team_ref, { endPlayer })

    navigate(`/history`)
  }

  const handleExit = () => {
    update(team_ref, { endPlayer })

    navigate(`/`)
  }

  return (
    <div className="flex h-dvh flex-col items-center gap-4 overflow-y-auto p-6">
      <h1 className="text-header">
        {team?.endCondition === 'win' ? 'Winner!' : 'Loser!'}
      </h1>

      <div className="flex w-full flex-col items-center gap-2">
        <Avatar className="mb-2 h-24 w-24 text-4xl">
          {endPlayer.playerName?.substring(0, 1).toUpperCase()}
        </Avatar>

        <p className="text-2xl font-bold">{endPlayer.playerName}</p>

        <p className="text-5xl font-bold">{endPlayer.score}</p>
      </div>

      <MatchDetails game={team} />

      <div className="mt-auto flex w-full flex-col gap-3">
        <div className="flex w-full flex-col gap-3">
          <StyledButton handleEvent={handlePlayAgain}>Play Again</StyledButton>
          <StyledButtonAlt handleEvent={handleNewGame}>New Game</StyledButtonAlt>
        </div>

        <div className="flex w-full gap-3">
          <StyledButtonAlt handleEvent={handleHistory}>History</StyledButtonAlt>
          <StyledButton handleEvent={handleExit}>Exit</StyledButton>
        </div>
      </div>
    </div>
  )
}

export default EndGame
