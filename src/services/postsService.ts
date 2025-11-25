import api, { Post, CreatePostData, UpdatePostData } from '@/lib/api';

class PostsService {
  async getAllPosts(): Promise<Post[]> {
    const response = await api.get<Post[]>('/posts');
    return response.data;
  }

  async getPostById(id: string): Promise<Post> {
    const response = await api.get<Post>(`/posts/${id}`);
    return response.data;
  }

  async createPost(data: CreatePostData): Promise<Post> {
    const response = await api.post<Post>('/posts', data);
    return response.data;
  }

  async updatePost(id: string, data: UpdatePostData): Promise<Post> {
    const response = await api.patch<Post>(`/posts/${id}`, data);
    return response.data;
  }

  async deletePost(id: string): Promise<void> {
    await api.delete(`/posts/${id}`);
  }
}

export default new PostsService();
