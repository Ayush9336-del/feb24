"use client"

export default function Popup({ onClose }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="bg-white text-gray-500 p-6 rounded-lg shadow-lg w-80">
        <h2 className="text-xl text-gray-500 font-bold mb-3">Dynamic Popup 🚀</h2>
        <p>This popup is dynamically imported.</p>

        <button
          onClick={onClose}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  )
}