import { useState } from 'react'
import { CirclePlus, CircleMinus } from 'lucide-react'
import StyledButton from '../components/button/StyledButton'
import Input from '../components/common/Input'
import { v4 as uuid } from 'uuid'
import Swal from 'sweetalert2'
import { update } from 'firebase/database'
import { useNavigate, useOutletContext } from 'react-router-dom'

const SetPlayer = () => {
  const [team, team_ref] = useOutletContext()
  const navigate = useNavigate()
  const [playerCount, setPlayerCount] = useState(1)
  const [formData, setFormData] = useState({
    players: [
      {
        id: uuid(),
        playerName: '',
        score: 0
      }
    ]
  })

  const handleAddPlayer = () => {
    setPlayerCount(playerCount + 1)
    setFormData({
      ...formData,
      players: [
        ...formData.players,
        {
          id: uuid(),
          playerName: '',
          score: 0
        }
      ]
    })
  }

  const handleRemovePlayer = (id) => {
    setPlayerCount(playerCount - 1)
    setFormData({
      ...formData,
      players: formData.players.filter((player) => player.id !== id)
    })
  }

  const handleChange = (e, id) => {
    setFormData({
      ...formData,
      players: formData.players.map((player) => {
        if (player.id === id) {
          return {
            ...player,
            playerName: e.target.value
          }
        }
        return player
      })
    })
  }

  const handleNext = () => {
    if (playerCount < 2) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please add at least 2 players'
      })
      return
    }

    formData?.players?.map((player) => {
      if (player.playerName === '') {
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Please fill all player name'
        })
        return
      }
    })

    update(team_ref, { players: formData.players })

    navigate(`/${team.teamId}/play`)
  }

  return (
    <div className="flex h-dvh flex-col gap-6 px-6 py-8">
      <h1 className="text-header">Set Player</h1>

      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        {formData?.players?.map((player, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="w-4 font-bold">{index + 1}</span>

            <Input
              label=""
              placeholder="Player Name"
              value={player.playerName}
              onChange={(e) => handleChange(e, player.id)}
              className="flex-1"
            />

            <button type="button" onClick={() => handleRemovePlayer(player.id)}>
              <CircleMinus className="text-black" />
            </button>
          </div>
        ))}

        <div className="mt-3 flex w-full justify-center">
          <button
            type="button"
            onClick={handleAddPlayer}
            className="rounded-full bg-brand-red p-1 text-white"
          >
            <CirclePlus size={28} />
          </button>
        </div>
      </div>

      <div className="flex w-full gap-2">
        <StyledButton handleEvent={handleNext}>Next</StyledButton>
      </div>
    </div>
  )
}

export default SetPlayer
