'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import PostEditor from '@/components/editor/PostEditor';
import { postService } from '@/services/postService';

export default function EditPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { postService.get(id).then(setPost).catch((e) => setError(e.message)); }, [id]);
  if (error) return <p className="p-8 text-red-600" data-testid="editor-load-error">{error}</p>;
  if (!post) return <p className="p-8 text-muted">Loading editor…</p>;
  return <PostEditor initial={post} />;
}
