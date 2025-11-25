import Link from 'next/link';
import { Post } from '@/lib/api';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('uk-UA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Link href={`/posts/${post.id}`}>
      <div className="card p-4 sm:p-6 hover:scale-[1.02] transition-transform cursor-pointer h-full flex flex-col">
        {post.imageUrl && (
          <div className="mb-3 sm:mb-4 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-40 sm:h-48 object-cover"
            />
          </div>
        )}

        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 hover:text-primary-600 transition-colors line-clamp-2">
          {post.title}
        </h2>

        {post.excerpt && (
          <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3 flex-grow">
            {post.excerpt}
          </p>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-gray-500 mt-auto">
          <span className="font-medium text-primary-600 truncate">{post.author.name}</span>
          <span className="text-xs">{formatDate(post.createdAt)}</span>
        </div>
      </div>
    </Link>
  );
}
