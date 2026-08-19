import { create } from "zustand"
import {
  getAllAnecdotes,
  addAnecdote,
  upvoteAnecdote,
} from "../services/anecdoteService"

const useAnecdoteStore = create((set, get) => ({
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
    upvote: async (id) => {
      const anecdote = get().anecdotes.find((a) => a.id === id)
      const updated = await upvoteAnecdote(id, {
        ...anecdote,
        votes: anecdote.votes + 1,
      })
      set((state) => ({
        anecdotes: state.anecdotes.map((anecdote) =>
          anecdote.id === id ? updated : anecdote,
        ),
      }))
    },
    add: async (anecdote) => {
      const added = await addAnecdote(anecdote)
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
