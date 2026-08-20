import AnecdoteForm from "./components/AnecdoteForm"
import Notification from "./components/Notification"
import AnecdoteList from "./components/AnecdoteList"
import NotificationContext from "./NotificationsContext"
import { useState } from "react"

const App = () => {
  const [notification, setNotification] = useState("")

  return (
    <div>
      <NotificationContext.Provider value={{ notification, setNotification }}>
        <h3>Anecdote app</h3>
        <Notification />
        <AnecdoteForm />
        <AnecdoteList />
      </NotificationContext.Provider>
    </div>
  )
}

export default App
