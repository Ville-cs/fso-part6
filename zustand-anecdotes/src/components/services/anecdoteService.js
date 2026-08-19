const backendUrl = "http://localhost:3001/anecdotes"

export const getAllAnecdotes = async () => {
  const response = await fetch(backendUrl)
  if (!response.ok) throw new Error("Failed to fetch anecdotes")
  return await response.json()
}

// pushes 6-8 again to create a separate branch
export const addAnecdote = async (anecdote) => {
  const response = await fetch(backendUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ anecdote, votes: 0 }),
  })
  if (!response.ok) throw new Error("Failed to create anecdotes")
  return await response.json()
}
