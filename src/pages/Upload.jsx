// src/pages/Upload.jsx

import { useState } from 'react'

export default function Upload() {

  const [title, setTitle] = useState('')
  const [audioFile, setAudioFile] = useState(null)
  const [thumbnailFile, setThumbnailFile] = useState(null)

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim()) {
      alert('タイトルを入力してください')
      return
    }

    if (!audioFile) {
      alert('音源ファイルを選択してください')
      return
    }

    if (!thumbnailFile) {
      alert('サムネイル画像を選択してください')
      return
    }

    try {

      setLoading(true)

      const formData = new FormData()

      formData.append('title', title)
      formData.append('audio', audioFile)
      formData.append('thumbnail', thumbnailFile)

      const response = await fetch(
        'https://hty.main.jp/audiar/pages/upload_track.php',
        {
          method: 'POST',
          body: formData,
          credentials: 'include'
        }
      )

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.message || 'アップロード失敗')
      }

      alert('アップロード完了')

      setTitle('')
      setAudioFile(null)
      setThumbnailFile(null)

      // inputリセット
      document.getElementById('audio_input').value = ''
      document.getElementById('thumbnail_input').value = ''

    } catch (error) {

      console.error(error)

      alert(
        error.message || 'アップロードに失敗しました'
      )

    } finally {

      setLoading(false)

    }
  }

  return (
    <main className="upload_page">

      <div className="upload_container">

        <h1 className="upload_title">
          曲をアップロード
        </h1>

        <form
          className="upload_form"
          onSubmit={handleSubmit}
        >

          {/* タイトル */}
          <div className="upload_group">

            <label className="upload_label">
              タイトル
            </label>

            <input
              className="upload_input"
              type="text"
              placeholder="曲名"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

          </div>

          {/* 音源 */}
          <div className="upload_group">

            <label className="upload_label">
              音源ファイル
            </label>

            <input
              id="audio_input"
              className="upload_file"
              type="file"
              accept="audio/*"
              onChange={(e) =>
                setAudioFile(e.target.files[0])
              }
            />

          </div>

          {/* サムネ */}
          <div className="upload_group">

            <label className="upload_label">
              サムネイル
            </label>

            <input
              id="thumbnail_input"
              className="upload_file"
              type="file"
              accept="image/*"
              onChange={(e) =>
                setThumbnailFile(e.target.files[0])
              }
            />

          </div>

          {/* ボタン */}
          <button
            type="submit"
            className="upload_submit"
            disabled={loading}
          >

            {loading
              ? 'アップロード中...'
              : 'アップロード'}

          </button>

        </form>

      </div>

    </main>
  )
}