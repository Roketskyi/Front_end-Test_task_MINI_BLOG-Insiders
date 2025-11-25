'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import postsService from '@/services/postsService';
import { Post } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAdmin } = useAuth();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      loadPost(params.id as string);
    }
  }, [params.id]);

  const loadPost = async (id: string) => {
    try {
      setLoading(true);
      const data = await postsService.getPostById(id);
      setPost(data);
    } catch (err: any) {
      setError('Пост не знайдено');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!post || !confirm('Ви впевнені, що хочете видалити цей пост?')) return;

    try {
      await postsService.deletePost(post.id);
      router.push('/');
    } catch (err: any) {
      alert('Помилка видалення поста');
      console.error(err);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Завантаження...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error || 'Пост не знайдено'}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-12">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => router.back()}
          className="mb-4 sm:mb-6 text-primary-600 hover:text-primary-700 flex items-center gap-2 text-sm sm:text-base"
        >
          ← Назад
        </button>

        <article className="card p-4 sm:p-6 md:p-8">
          {post.imageUrl && (
            <div className="mb-4 sm:mb-6 rounded-lg overflow-hidden">
              <img
                src={post.imageUrl}
                alt={post.title}
                className="w-full h-48 sm:h-64 md:h-96 object-cover"
              />
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            {post.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b">
            <span className="font-medium text-primary-600">{post.author.name}</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-xs sm:text-sm">{formatDate(post.createdAt)}</span>
          </div>

          <div className="prose prose-sm sm:prose-base md:prose-lg max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
              {post.content}
            </p>
          </div>

          {isAdmin() && (
            <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button
                onClick={() => router.push(`/admin/posts/edit/${post.id}`)}
                className="btn-primary w-full sm:w-auto"
              >
                Редагувати
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger w-full sm:w-auto"
              >
                Видалити
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
