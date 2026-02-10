type Props = {
  name: string
  service: string
  rating: number
  image: string
}

export default function ProviderCard({ name, service, rating, image }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md bg-white dark:bg-gray-800 transition">
      <img
        src={image}
        alt={name}
        className="w-full h-40 object-cover rounded-md mb-2"
      />
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{service}</p>
      <p className="text-yellow-500 font-semibold">⭐ {rating.toFixed(1)}</p>
    </div>
  )
}
