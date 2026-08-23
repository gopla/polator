import { Plus, Minus } from 'lucide-react'
import { useState } from 'react'
import ScoreChangerModal from '../modal/ScoreChangerModal'
import Avatar from '../common/Avatar'

const OtherCard = ({ player, rank }) => {
  const [isButtonShowed, setIsButtonShowed] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const [scoreType, setScoretype] = useState('add')

  const handleShowButton = () => {
    setIsButtonShowed(!isButtonShowed)
  }

  const handleAddScore = () => {
    setOpenModal(true)
    setScoretype('add')
    setIsButtonShowed(false)
  }

  const handleSubstractScore = () => {
    setOpenModal(true)
    setScoretype('substract')
    setIsButtonShowed(false)
  }

  return (
    <div className="rounded-2xl shadow-sm">
      <button
        type="button"
        onClick={handleShowButton}
        className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 p-4 text-black"
      >
        <span className="text-header">#{rank}</span>
        <Avatar>{player.playerName?.substring(0, 1).toUpperCase()}</Avatar>
        <div className="flex-1 text-left">
          <p>{player.playerName}</p>
          <p className="font-bold">{player.score}</p>
        </div>
      </button>

      {isButtonShowed && (
        <div className="flex justify-around rounded-b-2xl border border-t-0 border-gray-200 py-2">
          <button type="button" onClick={handleAddScore}>
            <Plus className="text-emerald-600" />
          </button>

          <button type="button" onClick={handleSubstractScore}>
            <Minus className="text-brand-red" />
          </button>
        </div>
      )}

      <ScoreChangerModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        player={player}
        type={scoreType}
      />
    </div>
  )
}

export default OtherCard
