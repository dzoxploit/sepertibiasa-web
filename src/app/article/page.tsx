"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ArticlePage() {
  const params = useSearchParams();
  const url = params.get("url");
  

  const [content, setContent] = useState("");

  useEffect(() => {
    if (!url) return;

    fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`)
      .then((res) => res.json())
      .then((data) => setContent(data.contents));
  }, [url]);

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div
        className="prose prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
}



