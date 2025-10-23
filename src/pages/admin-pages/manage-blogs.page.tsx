import { Blog } from '@/api/types';
import AdminBlogCard from '@/components/admin-components/admin-blog-card.component';
import BaseButton from '@/components/base-button/base-button.component';
import LoaderItem from '@/components/loader/loader.component';
import SearchFilter from '@/components/admin-components/search-filter.component';
import StatusFilter, { FilterStatus } from '@/components/admin-components/status-filter.component';
import { setErrorToast, setSuccessToast } from '@/store/toast/toast.actions';
import { 
  fetchFirestoreBlogsByChunk, 
  disableFirestoreBlog, 
  enableFirestoreBlog 
} from '@/utils/firebase/firestore.utils';
import { QueryDocumentSnapshot, DocumentData } from 'firebase/firestore';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const ManageBlogsPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [lastDoc, setLastDoc] = useState<QueryDocumentSnapshot<DocumentData, DocumentData> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');

  const observerRef = useRef<HTMLDivElement | null>(null);
  const queryLimit = 15;

  const fetchBlogs = async () => {
    if (!hasMore || isLoading) return;
    
    setIsLoading(true);
    try {
      const resultDocs = await fetchFirestoreBlogsByChunk(queryLimit, true, lastDoc);
      
      if (resultDocs.length < queryLimit) {
        setHasMore(false);
      }
      
      if (resultDocs.length > 0) {
        setLastDoc(resultDocs[resultDocs.length - 1]);
        const newBlogs = resultDocs.map(doc => doc.data() as Blog);
        setBlogs(prev => [...prev, ...newBlogs]);
      }
    } catch (error) {
      dispatch(setErrorToast('Erreur lors du chargement des blogs'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          fetchBlogs();
        }
      },
      { threshold: 1.0, rootMargin: '100px 0px 0px 0px' }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [isLoading, hasMore]);

  const handleDisable = async (blog: Blog) => {
    setActionLoading(blog.id);
    try {
      const disabledBlog = await disableFirestoreBlog(blog);
      if (disabledBlog) {
        setBlogs(prev => 
          prev.map(b => b.id === blog.id ? disabledBlog : b)
        );
        dispatch(setSuccessToast('Blog désactivé avec succès'));
      } else {
        dispatch(setErrorToast('Erreur lors de la désactivation du blog'));
      }
    } catch (error) {
      dispatch(setErrorToast('Erreur lors de la désactivation du blog'));
    } finally {
      setActionLoading(null);
    }
  };

  const handleEnable = async (blog: Blog) => {
    setActionLoading(blog.id);
    try {
      const enabledBlog = await enableFirestoreBlog(blog);
      if (enabledBlog) {
        setBlogs(prev => 
          prev.map(b => b.id === blog.id ? enabledBlog : b)
        );
        dispatch(setSuccessToast('Blog activé avec succès'));
      } else {
        dispatch(setErrorToast('Erreur lors de l\'activation du blog'));
      }
    } catch (error) {
      dispatch(setErrorToast('Erreur lors de l\'activation du blog'));
    } finally {
      setActionLoading(null);
    }
  };

  const handleCreateBlog = () => {
    navigate('/me/create-blog');
  };

  // Filter and search blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      // Filter by status
      if (statusFilter === 'active' && blog.disabled) return false;
      if (statusFilter === 'disabled' && !blog.disabled) return false;

      // Filter by search term
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        return (
          blog.title.toLowerCase().includes(searchLower) ||
          blog.content.toLowerCase().includes(searchLower) ||
          blog.publisherEmail.toLowerCase().includes(searchLower)
        );
      }

      return true;
    });
  }, [blogs, searchTerm, statusFilter]);

  return (
    <div className="flex flex-col mx-auto py-4 px-4">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-dark">
          Gérer les articles de blog
        </h2>
        <BaseButton
          clickHandler={handleCreateBlog}
          className="!px-4 !py-2"
        >
          Créer un article
        </BaseButton>
      </div>

      {/* Search and Filter Section */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          placeholder="Rechercher par titre, contenu ou auteur..."
          className="flex-1"
        />
        <StatusFilter
          currentStatus={statusFilter}
          onStatusChange={setStatusFilter}
        />
      </div>

      {/* Results count */}
      {(searchTerm || statusFilter !== 'all') && (
        <div className="mb-4 text-sm text-gray-600">
          {filteredBlogs.length} résultat{filteredBlogs.length > 1 ? 's' : ''} trouvé{filteredBlogs.length > 1 ? 's' : ''}
        </div>
      )}

      {filteredBlogs.length === 0 && !isLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg mb-4">
            {blogs.length === 0 
              ? 'Aucun article de blog trouvé' 
              : 'Aucun résultat ne correspond à votre recherche'}
          </p>
          {blogs.length === 0 && (
            <BaseButton clickHandler={handleCreateBlog}>
              Créer votre premier article
            </BaseButton>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <AdminBlogCard
              key={blog.id}
              blog={blog}
              onDisable={handleDisable}
              onEnable={handleEnable}
              loading={actionLoading === blog.id}
            />
          ))}
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center mt-8">
          <LoaderItem className="w-[2.5rem] border-[0.1rem]" />
        </div>
      )}

      <div className="h-10" ref={observerRef}></div>
    </div>
  );
};

export default ManageBlogsPage;

