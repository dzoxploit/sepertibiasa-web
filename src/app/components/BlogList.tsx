"use client";

import { Post } from "../types/medium";

const DEFAULT_IMAGE = "/images/default.jpeg";

/* =========================
   CLEAN HTML → TEXT
========================= */
function getExcerpt(html: string, length = 160) {
  return (
    html
      .replace(/<[^>]*>?/gm, "")
      .replace(/&[^;]+;/g, " ")
      .trim()
      .slice(0, length) + "..."
  );
}

/* =========================
   ENHANCE MEDIUM IMAGE
========================= */
function enhanceMediumImage(url: string) {
  return url.replace(/max\/\d+/, "max/1200");
}

/* =========================
   EXTRACT IMAGE
========================= */
function extractThumbnail(html: string): string | null {
  if (!html) return null;

  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (!match) return null;

  let url = match[1];

  if (url.startsWith("//")) {
    url = "https:" + url;
  }

  return enhanceMediumImage(url);
}

/* =========================
   GET BEST THUMBNAIL
========================= */
function getThumbnail(item: Post): string {
  if (item.thumbnail && item.thumbnail.startsWith("http")) {
    return enhanceMediumImage(item.thumbnail);
  }

  return (
    extractThumbnail(item.content) ||
    extractThumbnail(item.description) ||
    DEFAULT_IMAGE
  );
}

/* =========================
   COMPONENT
========================= */
export default function BlogList({ items }: { items: Post[] }) {
  return (
    <section className="py-32 px-4 bg-black">
      <div className="max-w-2xl mx-auto space-y-16">
        {/* TITLE */}
        <h2 className="text-3xl md:text-4xl font-serif text-center">
          Catatan Kehidupan
        </h2>

        {/* LIST */}
        {items.map((item) => {
          const imageSrc = getThumbnail(item);

          return (
            <a
              key={item.guid}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              {/* CARD */}
              <div
                className="bg-[#0f0f0f] rounded-2xl overflow-hidden 
border border-white/5 
transition duration-500 
hover:border-white/20 
hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={imageSrc}
                    alt={item.title}
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.src.includes(DEFAULT_IMAGE)) {
                        target.src = DEFAULT_IMAGE;
                      }
                    }}
                    className="w-full h-[400px] md:h-[120px] object-cover 
                    transition duration-700 group-hover:scale-105"
                  />

                  {/* overlay cinematic */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  {/* DATE */}
                  <p className="text-xs text-white/40 mb-2 tracking-wide">
                    {new Date(item.pubDate).toLocaleDateString("id-ID")}
                  </p>

                  {/* TITLE */}
                  <h3 className="text-xl md:text-2xl font-serif leading-snug text-white group-hover:text-white/90 transition">
                    {item.title}
                  </h3>

                  {/* EXCERPT */}
                  <p className="mt-3 text-white/60 text-sm leading-relaxed">
                    {getExcerpt(item.description)}
                  </p>

                  {/* CTA */}
                  <span className="mt-5 inline-flex items-center gap-2 text-white/40 group-hover:text-white transition">
                    Baca cerita
                    <span className="group-hover:translate-x-1 transition">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
