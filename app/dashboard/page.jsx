"use client"

import dynamic from "next/dynamic"

 
const Chart = dynamic(() => import("../component/Chart"), {
  ssr: false,
  loading: () => <p>Loading chart...</p>,
})

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-center font-bold text-4xl"> Dashboard</h1>
      <Chart />
    </div>
  )
}