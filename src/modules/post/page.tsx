"use client";

import { useEffect, useState } from "react";
import { fetchPosts } from "@/modules/post/api/post.api";
import type { Post } from "@/modules/post/types/post.types";
import { PostCard } from "@/modules/post/ui/PostCard";
import { toast } from "@/shared/feedback/toast";

export default function Page() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .catch(() => toast.error("Không tải được danh sách bài viết"));
  }, []);

  return (
    <div className="grid gap-4">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
}


