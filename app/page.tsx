"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Roboto } from "next/font/google"

// dynamic import
const Popup = dynamic(() => import("../app/component/Popup"), {
  loading: () => <p>Loading popup...</p>,
  ssr: false, 
})

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
})
export default function Home() {
  const [show, setShow] = useState(false)

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-5">
      <h1 className="text-2xl font-bold">Dynamic Popup Example</h1>

      <button
        onClick={() => setShow(true)}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Open Popup
      </button>

      {show && <Popup onClose={() => setShow(false)} />}

        <div className={roboto.className}>
      <h1>This uses Roboto font</h1>
    </div>

    </div>
  )
}