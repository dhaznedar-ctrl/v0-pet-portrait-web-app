'use client'

import Image from 'next/image'

const examplePortraits = [
  {
    id: 1,
    src: '/images/macbook-air-studio.webp',
    alt: 'Cat portrait with oysters and wine',
  },
  {
    id: 2,
    src: '/images/macbook-air-studio.webp',
    alt: 'Dog portrait with steak dinner',
  },
  {
    id: 3,
    src: '/images/macbook-air-studio.webp',
    alt: 'Border Collie portrait with steak',
  },
]

export function ExamplePortraits() {
  return (
    <section className="py-12">
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-center mb-8">
        Example Portraits
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {examplePortraits.map((portrait) => (
          <div
            key={portrait.id}
            className="aspect-[3/4] relative rounded-lg overflow-hidden bg-muted"
          >
            <Image
              src={portrait.src || "/placeholder.svg"}
              alt={portrait.alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
