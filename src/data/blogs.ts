import { BlogPost } from '@/types/blog'

export const blogs: BlogPost[] = [
  // Add your blog posts here
]

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogs.find(blog => blog.id === id)
}
