import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import api from "../../lib/api";
import { ArrowLeft, Eye } from "lucide-react";

export default function PublicBlogPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/public/blogs/${slug}`)
      .then(r => setBlog(r.data.data))
      .catch(() => setError("博客不存在或未公开"));
  }, [slug]);

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">📖</p>
          <p className="text-zinc-400">{error}</p>
          <Link to="/login" className="text-white underline text-sm mt-4 block">返回</Link>
        </div>
      </div>
    );
  }

  if (!blog) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center"><div className="text-zinc-500 animate-pulse">加载中...</div></div>;
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <Link to="/login" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white text-sm mb-8 transition-colors">
          <ArrowLeft size={16} /> 返回
        </Link>
        <article>
          <h1 className="text-3xl font-bold text-white mb-2">{blog.title}</h1>
          <div className="flex items-center gap-4 text-zinc-500 text-sm mb-8">
            <span>{blog.createTime?.slice(0, 10)}</span>
            <span className="flex items-center gap-1"><Eye size={14} /> {blog.viewCount}</span>
          </div>
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{blog.content || ""}</ReactMarkdown>
          </div>
        </article>
      </div>
    </div>
  );
}
