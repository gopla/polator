import { useOutletContext } from 'react-router-dom'

const ScoreScreen = () => {
  const [team] = useOutletContext()

  const scoreData = team?.scores || []

  return (
    <div className="flex h-full flex-col gap-3 p-3">
      <h1 className="text-header">Score Detail</h1>
      <p>Current Round: {team?.round || 1}</p>

      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse text-center">
          <thead>
            <tr>
              {team?.scores &&
                team?.scores[team?.scores?.length - 1]?.players?.map(
                  (player, index) => (
                    <th key={index} className="border-b p-2 font-semibold">
                      {player.playerName}
                    </th>
                  )
                )}
            </tr>
          </thead>
          <tbody>
            {scoreData.length > 0 &&
              scoreData?.map((score, index) => (
                <tr key={index}>
                  {score.players.map((player, _index) => {
                    const accumulatedScore = scoreData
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

export default ScoreScreen
