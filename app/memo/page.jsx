export default async function Page() {
  console.log("Component rendered")

  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "force-cache",  
  })

  const data = await res.json()

  return (
    <div>
      <h1>Memoization Test</h1>
      <p>{data.title}</p>
    </div>
  )
} 