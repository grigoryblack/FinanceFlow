import { PostList } from '../features/post-management/ui/post-list'
import { CreatePostForm } from '../features/post-management/ui/create-post-form'

export default function Home() {
  return (
    <main className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">FinanceFlow - Post Management</h1>
        
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold mb-4">Create New Post</h2>
            <CreatePostForm />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Posts</h2>
            <PostList />
          </div>
        </div>
      </div>
    </main>
  )
}
