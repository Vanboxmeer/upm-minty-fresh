import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useBlogPosts } from "@/hooks/useBlogPosts";
import { handleImageError } from "@/lib/imageFallback";

const NewsCards = () => {
  const { fetchPublicPosts, displayedPosts, loading } = useBlogPosts();
  useEffect(() => { fetchPublicPosts(); }, [fetchPublicPosts]);
  const recent = displayedPosts.slice(0, 3);

  return (
    <div id="news" style={{ maxWidth: 1200, margin: "0 auto", padding: "64px 24px", display: "flex", flexDirection: "column", gap: 28 }}>
      <h2 style={{ margin: 0, fontFamily: "'Outfit',sans-serif", fontSize: 36, fontWeight: 600, color: "#fff" }}>News and insights</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
        {loading && [0, 1, 2].map((i) => (
          <div key={i} style={{ flex: "1 1 300px", minHeight: 280, background: "#0f1730", border: "1px solid #243049", borderRadius: 18 }} />
        ))}
        {!loading && recent.map((post) => {
          const category = post.categories?.[0] || post.category || "";
          return (
            <Link key={post.id} to={`/blog/${post.slug}`} className="card"
              style={{ flex: "1 1 300px", minWidth: 0, background: "#0f1730", border: "1px solid #243049", borderRadius: 18, display: "flex", flexDirection: "column", color: "inherit", overflow: "hidden" }}>
              <div style={{ aspectRatio: "16/8", background: "#16244a", overflow: "hidden" }}>
                <img src={post.featured_image || "/placeholder.svg"} onError={handleImageError} alt={post.featured_image_alt || post.title} loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 8 }}>
                {category && <div style={{ fontSize: 13, fontWeight: 700, color: "#f2b84b", textTransform: "uppercase", letterSpacing: ".06em" }}>{category}</div>}
                <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 20, fontWeight: 600, color: "#fff" }}>{post.title}</div>
                {post.excerpt && <div style={{ fontSize: 15, color: "#b7c3dc", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{post.excerpt}</div>}
              </div>
            </Link>
          );
        })}
      </div>
      <Link to="/blog" style={{ fontWeight: 700, color: "#3ddbe8" }}>View all news</Link>
    </div>
  );
};

export default NewsCards;
