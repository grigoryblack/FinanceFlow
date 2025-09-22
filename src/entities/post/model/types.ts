export interface Post {
  id: string
  title: string
  content: string | null
  published: boolean
  createdAt: Date
  updatedAt: Date
}

export interface CreatePostData {
  title: string
  content?: string
  published?: boolean
}

export interface UpdatePostData {
  title?: string
  content?: string
  published?: boolean
}
