import { describe, it, expect, beforeEach, vi } from "vitest"
import { renderHook, act } from "@testing-library/react"

vi.mock("../services/anecdoteService", () => ({
  getAllAnecdotes: vi.fn(),
  upvoteAnecdote: vi.fn(),
}))

import { getAllAnecdotes } from "../services/anecdoteService"
import useAnecdoteStore, {
  useAnecdotes,
  //   useFilter,
  useAnecdoteActions,
} from "./anecdoteStore"

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: "" })
  vi.clearAllMocks()
})

describe("useAnecdoteActions", () => {
  it("initialize loads anecdotes from service", async () => {
    const mockAnecdotes = [{ id: 1, content: "Test", votes: 0 }]

    getAllAnecdotes.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual(mockAnecdotes)
  })

  it("component receives anecdotes from store sorted by votes", async () => {
    const mockAnecdotes = [
      { id: 3, content: "Test3", votes: 3 },
      { id: 2, content: "Test2", votes: 1 },
      { id: 2, content: "Test2", votes: 2 },
    ]

    getAllAnecdotes.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    const votes = anecdotesResult.current.map((anecdote) => anecdote.votes)
    expect(votes).toEqual([...votes].sort((a, b) => b - a))
  })
})
