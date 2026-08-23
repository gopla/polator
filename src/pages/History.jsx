import { ArrowLeft, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { format } from 'date-fns'
import Swal from 'sweetalert2'
import { ref, remove } from 'firebase/database'
import { database, useFirebase } from '../utils/firebase'

const History = () => {
  const games_ref = ref(database, 'games')
  const games = useFirebase(games_ref)
  const navigate = useNavigate()

  const gamesData = Object.values(games || {}).filter(
    (game) => game.isFinisihed === true
  )
  const orderByDateGamesData = [...gamesData].sort(
    (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
  )

  const [historyData, setHistoryData] = useState([])
  const [pageType, setPageType] = useState('list')

  const handleToHistoryDetail = (game) => {
    setPageType('detail')
    setHistoryData(game)
  }

  const handleBack = () => {
    if (pageType === 'detail') {
      setPageType('list')
      setHistoryData([])
      return
    }

    navigate(-1)
  }

  const handleDelete = (game) => {
    Swal.fire({
      icon: 'warning',
      title: 'Delete this game?',
      text: `${game?.endPlayer?.playerName ?? 'This game'}'s record will be permanently deleted.`,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      confirmButtonColor: '#db354d'
    }).then((result) => {
      if (!result.isConfirmed) return

      remove(ref(database, `games/${game.teamId}`))

      if (pageType === 'detail') {
        setPageType('list')
        setHistoryData([])
      }
    })
  }

  return (
    <div className="flex h-dvh w-full flex-col gap-4 p-4">
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={handleBack}
          className="rounded-full p-2 hover:bg-gray-100"
        >
          <ArrowLeft />
        </button>
        <h1 className="text-header">History</h1>
      </div>

      {pageType === 'list' && (
        <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
          {orderByDateGamesData.length > 0 ? (
            orderByDateGamesData.map((game, index) => (
              <HistoryCard
                key={index}
                game={game}
                handleClick={handleToHistoryDetail}
                handleDelete={handleDelete}
              />
            ))
          ) : (
            <p className="mt-8 text-center text-sm text-gray-400">
              No games played yet.
            </p>
          )}
        </div>
      )}

      {pageType === 'detail' && (
        <HistoryDetail game={historyData} handleDelete={handleDelete} />
      )}
    </div>
  )
}

const HistoryCard = ({ game, handleClick, handleDelete }) => {
  return (
    <div
      onClick={() => handleClick(game)}
      className="flex w-full cursor-pointer items-center gap-2 rounded-2xl border border-gray-200 p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex-1 text-left">
        <p className="text-xs text-gray-400">
          {game?.createdAt && format(game.createdAt, 'dd-MM-yyyy HH:mm:ss')}
        </p>

        <p className="font-bold">
          {game?.endPlayer?.playerName} / {game?.endPlayer?.score} pts
        </p>

        <p className="text-sm text-gray-500">{game?.round} rounds</p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          handleDelete(game)
        }}
        className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-brand-red"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}

const HistoryDetail = ({ game, handleDelete }) => {
  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-2xl border border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <p className="font-bold">
          {game.createdAt && format(game.createdAt, 'dd-MM-yyyy HH:mm:ss')}
        </p>

        <button
          type="button"
          onClick={() => handleDelete(game)}
          className="rounded-full p-2 text-gray-400 hover:bg-red-50 hover:text-brand-red"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <p>
        {game.endPlayer.playerName} / {game.endPlayer.score} pts
      </p>

      <p>{game.round} rounds</p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-center">
          <thead>
            <tr>
              {game?.scores &&
                game?.scores[game?.scores?.length - 1]?.players?.map(
                  (player, index) => (
                    <th key={index} className="border-b p-2 font-semibold">
                      {player.playerName}
                    </th>
                  )
                )}
            </tr>
          </thead>
          <tbody>
            {game?.scores.length > 0 &&
              game?.scores?.map((score, index) => (
                <tr key={index}>
                  {score.players.map((player, _index) => {
                    const accumulatedScore = game?.scores
                      .slice(0, index + 1)
                      .reduce(
                        (acc, round) => acc + round.players[_index].score,
                        0
                      )

                    return (
                      <td key={_index} className="p-2">
                        <span className="inline-flex items-center gap-1">
                          <span>{accumulatedScore}</span>
                          <span
                            className={
                              player.score > 0
                                ? 'text-emerald-600'
                                : 'text-brand-red'
                            }
                          >
                            ({player.score > 0 ? '+' : ''}
                            {player.score})
                          </span>
                        </span>
                      </td>
                    )
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default History
