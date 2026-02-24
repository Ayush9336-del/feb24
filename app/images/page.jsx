import Image from "next/image"

async function getImages() {
  const res = await fetch("https://picsum.photos/v2/list?page=1&limit=6", {
    cache: "no-store", // always fresh
  })

  return res.json()
}

export default async function Page() {
  const images = await getImages()

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Dummy Images</h1>

      <div className="grid grid-cols-2 gap-6">
        {images.map((img) => (
          <div key={img.id} className="border p-3 rounded-lg">
            <Image
              src={img.download_url}
              alt={img.author}
              width={300}
              height={200}
              className="rounded-lg"
            />
            <p className="mt-2 text-sm">{img.author}</p>
          </div>
        ))}
      </div>
    </div>
  )
}