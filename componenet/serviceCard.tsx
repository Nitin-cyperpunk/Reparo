type Props = {
  title: string
  description: string
  icon: string
}

export default function ServiceCard({ title, description, icon }: Props) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={icon} alt={title} className="w-16 h-16 mb-3" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  )
}
