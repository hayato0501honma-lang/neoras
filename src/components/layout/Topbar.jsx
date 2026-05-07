import { useNavigate } from 'react-router-dom'

export default function Topbar() {
  const navigate = useNavigate()

  return (
    <div className="topbar">
      <button
        className="home_btn"
        onClick={() => navigate('/')}
      >
      <img src="/src/assets/images/home.png" alt="home" />
      </button>

      {/* 左：検索 */}
      <input
        className="search_input"
        placeholder="検索"
      />

      {/* 右：アップロードボタン */}
      <button
        className="upload_btn"
        onClick={() => navigate('/upload')}
      >
      <img src="/src/assets/images/upload.png" alt="upload" />
      </button>
    </div>
  )
}