import { Blog, IUser } from '@/api/types';
import BaseButton, { buttonType } from '../base-button/base-button.component';
import GenericImage from '../generic-image/generic-image.component';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getFirestoreUserByEmail } from '@/utils/firebase/firestore.utils';

type AdminBlogCardProps = {
  className?: string;
  blog: Blog;
  onDisable: (blog: Blog) => void;
  onEnable: (blog: Blog) => void;
  loading?: boolean;
}

const AdminBlogCard = ({ className = "", blog, onDisable, onEnable, loading = false }: AdminBlogCardProps) => {
  const navigate = useNavigate();
  const [publisher, setPublisher] = useState<IUser | null>(null);

  useEffect(() => {
    const fetchPublisher = async () => {
      const user = await getFirestoreUserByEmail(blog.publisherEmail);
      if (user) setPublisher(user);
    };
    fetchPublisher();
  }, [blog.publisherEmail]);

  const handleViewBlog = () => {
    navigate(`/blogs/${blog.id}`);
  };

  const handleEditBlog = () => {
    navigate(`/me/edit-blog/${blog.id}`);
  };

  // Truncate content for preview
  const stripHtml = (html: string) => {
    const tmp = document.createElement('DIV');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const truncatedContent = stripHtml(blog.content).substring(0, 150) + '...';

  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow ${className}`}>
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-200">
        <GenericImage
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        {blog.disabled && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Désactivé
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {blog.title}
        </h3>

        <div className="text-sm text-gray-600 mb-3">
          <p className="line-clamp-3">{truncatedContent}</p>
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <div>
            <p className="font-medium text-gray-700">
              {publisher ? `${publisher.firstName} ${publisher.lastName}` : 'Chargement...'}
            </p>
            <p>{new Date(blog.createdAt).toLocaleDateString('fr-FR')}</p>
          </div>
          <div className="text-right">
            <p>{blog.views || 0} vues</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <BaseButton
            clickHandler={handleViewBlog}
            type={buttonType.clear}
            className="flex-1 !py-2 !px-3 !text-sm"
          >
            Voir
          </BaseButton>

          <BaseButton
            clickHandler={handleEditBlog}
            type={buttonType.green}
            className="flex-1 !py-2 !px-3 !text-sm"
          >
            Modifier
          </BaseButton>

          {blog.disabled ? (
            <BaseButton
              clickHandler={() => onEnable(blog)}
              className="flex-1 !py-2 !px-3 !text-sm !bg-green-500 !border-green-600"
              disabled={loading}
            >
              {loading ? '...' : 'Activer'}
            </BaseButton>
          ) : (
            <BaseButton
              clickHandler={() => onDisable(blog)}
              type={buttonType.clear}
              className="flex-1 !py-2 !px-3 !text-sm !bg-red-500 !border-red-600 !text-white"
              disabled={loading}
            >
              {loading ? '...' : 'Désactiver'}
            </BaseButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminBlogCard;

