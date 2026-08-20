import { useAnecdotes } from "../useAnecdotes"
import { useContext } from "react"
import NotificationContext from "../NotificationsContext"

const Anecdote = ({ anecdote }) => {
  const { setNotification } = useContext(NotificationContext)

  const { upvoteAnecdote } = useAnecdotes()

  const handleVote = (anecdote) => {
    upvoteAnecdote(anecdote)
    setNotification(`Upvoted: ${anecdote.content}`)
    setTimeout(() => {
      setNotification("")
    }, 5000)
  }
  return (
    <div>
      <div>{anecdote.content}</div>
      <div>
        has {anecdote.votes}
        <button onClick={() => handleVote(anecdote)}>vote</button>
      </div>
    </div>
  )
}

export default Anecdote
