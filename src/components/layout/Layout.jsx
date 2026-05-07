import Sidebar from "./Sidebar"
import Rightbar from "./Rightbar"
import Player from "./Player"
import Topbar from "./Topbar"

export default function Layout({ children }) {
  return (
    <>
      <div className="layout">

        <Sidebar />

        <div className="center">
          <Topbar />
          <main className="main">
            {children}
          </main>
        </div>

        <Rightbar />

      </div>

      <Player />
    </>
  )
}