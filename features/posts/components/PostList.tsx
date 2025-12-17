"use client";

import { useEffect, useRef } from "react";
import { useInfinitePosts } from "../hook/useInfinitePosts";
import { Loader } from "@/features/shared/ui/Loader";

const PostList = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status } =
    useInfinitePosts();

  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loadMoreRef.current || !hasNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { 
        root: null, 
        rootMargin: "100px", 
        threshold: 0, 
     }
    );

    
    observer.observe(loadMoreRef.current);

    return () => observer.disconnect();


  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return (
    <div className="max-w-[600px] mx-auto">
      {/* data */}
      {data?.pages.map((page, pageIndex) => (
        <div key={pageIndex}>
          {page.map((post) => (
            <div key={post.id} className="border-2 p-4 mb-3">
              <h3>{post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      ))}

      {isFetchingNextPage && <Loader />}

      {/* target div */}
      <div ref={loadMoreRef} className="h-px" />
    </div>
  ); 
};

export default PostList;
