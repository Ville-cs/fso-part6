import { create } from "zustand"
import {
  getAllAnecdotes,
  addAnecdote,
} from "./components/services/anecdoteService"

const useAnecdoteStore = create((set) => ({
  anecdotes: [],
  filter: "",
  actions: {
    initialize: async () => {
      const anecdotes = await getAllAnecdotes()
      set(() => ({ anecdotes }))
    },
    addFilter: (filter) =>
      set(() => ({
        filter: filter,
      })),
    upvote: (id) =>
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id
            ? { ...anecdote, votes: anecdote.votes + 1 }
            : anecdote,
        ),
      })),
    add: async (anecdote) => {
      const added = await addAnecdote(anecdote)
      console.log(added)
      set((state) => ({ anecdotes: [...state.anecdotes, added] }))
    },
  },
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)
  if (filter)
    return anecdotes.filter((a) =>
      a.content.toLowerCase().includes(filter.toLowerCase()),
    )
  return anecdotes
}

export const useAnecdoteActions = () =>
  useAnecdoteStore((state) => state.actions)
