import { prisma } from '../../../shared/lib/prisma'
import type { CreatePostData, UpdatePostData, Post } from '../model/types'

export class PostService {
  static async getAllPosts(): Promise<Post[]> {
    return await prisma.post.findMany({
      orderBy: { createdAt: 'desc' }
    })
  }

  static async getPostById(id: string): Promise<Post | null> {
    return await prisma.post.findUnique({
      where: { id }
    })
  }

  static async createPost(data: CreatePostData): Promise<Post> {
    return await prisma.post.create({
      data: {
        title: data.title,
        content: data.content || null,
        published: data.published || false
      }
    })
  }

  static async updatePost(id: string, data: UpdatePostData): Promise<Post> {
    return await prisma.post.update({
      where: { id },
      data
    })
  }

  static async deletePost(id: string): Promise<Post> {
    return await prisma.post.delete({
      where: { id }
    })
  }
}
