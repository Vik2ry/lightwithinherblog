import Image from "next/image"
import Link from "next/link"

interface BlogCardProps {
  title: string
  excerpt: string
  slug: string
  publishedAt: string
  category: string
  image: string
}

export default function BlogCard({ title, excerpt, slug, publishedAt, category, image }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
    >
      <div className="relative w-full h-48">
        <Image src={image || "/placeholder.svg"} alt={title} layout="fill" objectFit="cover" className="rounded-t-lg" />
      </div>
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-3">
          <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-medium">{category}</span>
          <time className="text-gray-500 text-sm">
            {new Date(publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
          </time>
        </div>
        <h3 className="font-serif text-xl font-semibold text-gray-900 mb-2 leading-tight">{title}</h3>
        <p className="text-gray-600 text-sm line-clamp-3">{excerpt}</p>
        <span className="text-purple-600 font-semibold text-sm mt-4 inline-block hover:underline">Read More →</span>
      </div>
    </Link>
  )
}
