import { usePlayerStore } from "../../store/playerStore"

export default function Player() {
  const currentTrack = usePlayerStore((s) => s.currentTrack)

  return (
    <div className="player">

      <div className="player-left">
        {currentTrack && (
          <>
            <img src={currentTrack.thumbnail} />
            <div>
              <div>{currentTrack.title}</div>
              <div className="music_p">{currentTrack.artist}</div>
            </div>
          </>
        )}
      </div>

      <div className="player-center">
        {currentTrack && (
          <audio src={currentTrack.url} controls autoPlay />
        )}
      </div>

      <div className="player-right">
        🔊
      </div>

    </div>
  )
}