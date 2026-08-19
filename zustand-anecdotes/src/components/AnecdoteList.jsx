import { useAnecdotes, useAnecdoteActions } from "../stores/anecdoteStore"
import { useNotificationActions } from "../stores/notificationStore"

const AnecdoteList = () => {
  const anecdotes = useAnecdotes()
  const { upvote } = useAnecdoteActions()
  const { setMessage } = useNotificationActions()

  const vote = (id) => {
    upvote(id)
    setMessage("Upvoted anecdote!")
    setTimeout(() => {
      setMessage("")
    }, 5000)
  }

  const sortedAnecdotes = anecdotes.toSorted((a, b) => b.votes - a.votes)

  return (
    <div>
      {sortedAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList
