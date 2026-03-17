import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

const SlugResolver = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) { navigate("/404", { replace: true }); return; }

    const resolve = async () => {
      // Strip legacy prefixes
      const clean = slug
        .replace(/^index\.php\//i, "")
        .replace(/\/$/, "")
        .toLowerCase();

      // Check products
      const { data: product } = await supabase
        .from("products")
        .select("slug")
        .eq("slug", clean)
        .single();

      if (product?.slug) {
        navigate(`/product/${product.slug}`, { replace: true });
        return;
      }

      // Check blog posts
      const { data: article } = await supabase
        .from("blog_posts")
        .select("slug")
        .eq("slug", clean)
        .single();

      if (article?.slug) {
        navigate(`/blog/${article.slug}`, { replace: true });
        return;
      }

      navigate("/404", { replace: true });
    };

    resolve();
  }, [slug, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-red-50">
      <p className="text-gray-500 text-sm">Redirecting...</p>
    </div>
  );
};

export default SlugResolver;