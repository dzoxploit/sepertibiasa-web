import { MediumResponse, Post } from "./types/medium";
import HeroSlider from "./components/HeroSlider";

// Strip HTML tags and HTML entities, return plain text excerpt
function getExcerpt(html: string, length = 160) {
  const text = html
    .replace(/<[^>]*>?/gm, "")
    .replace(/&[^;]+;/g, " ")
    .trim();
  return text.substring(0, length) + (text.length > length ? "..." : "");
}

// Extract the first <img src="..."> from an HTML string
function extractThumbnail(html: string): string | null {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match ? match[1] : null;
}

async function getPosts(): Promise<MediumResponse> {
  const res = await fetch(
    "https://api.rss2json.com/v1/api.json?rss_url=https://sepertibiasa.medium.com/feed",
    { next: { revalidate: 3600 } },
  );
  if (!res.ok) throw new Error("Gagal mengambil data dari Medium");
  const data = await res.json();

  // rss2json sometimes puts the image URL in `thumbnail`, sometimes it's
  // embedded inside `content` or `description` as an <img> tag.
  // Resolve the best available source for each post.
  const items: Post[] = (data.items ?? []).map((item: Post) => {
    const thumbnail =
      item.thumbnail && item.thumbnail.startsWith("http")
        ? item.thumbnail
        : (extractThumbnail(item.content) ??
          extractThumbnail(item.description) ??
          "");
    return { ...item, thumbnail };
  });

  return { ...data, items };
}

export default async function Home() {
  const data = await getPosts();

  return (
    <main className="w-full">
      {/* SECTION 1: HERO */}
      <HeroSlider />

      {/* SECTION 2: VIDEO & NARASI */}
      <section className="min-h-screen relative flex items-center justify-center py-20 px-6">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.4]"
        >
          <source src="/video/bg.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 glass-card p-10 md:p-16 max-w-5xl rounded-3xl animate-fadeUp">
          <p className="font-serif italic text-center text-2xl md:text-4xl leading-snug text-white/90">
            &ldquo;Terkadang hidup seperti biasa tidak semudah bagi beberapa
            orang... mungkin disaat ditinggal selama-lamanya orang yang
            dicintai, dikecewakan, dijatuhkan, dipecat, atau Gerd Anxiety kambuh
            terus menerus. Menjalani hidup &lsquo;seperti biasa&rsquo; bisa
            terasa sangat susah. Ini adalah catatanku ketika bisa kembali hidup
            dengan nyaman dan tentram.&rdquo;
          </p>
        </div>
      </section>

      {/* SECTION 3: BLOG */}
      <section
        id="catatan"
        className="min-h-screen bg-black px-6 py-24 md:py-32"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between mb-16 border-b border-white/10 pb-6 gap-4">
            <h2 className="font-serif text-4xl md:text-5xl font-medium tracking-tight">
              Catatan Terbaru
            </h2>
            <p className="text-white/50 text-lg">
              Menemukan damai dalam tulisan
            </p>
          </div>

          {data.items.length === 0 ? (
            <p className="text-white/40 text-center py-20">
              Belum ada catatan tersedia.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.items.map((item: Post) => (
                <a
                  key={item.guid}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group overflow-hidden rounded-2xl bg-[#111] border border-white/5 flex flex-col transition-all duration-500 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.9)]"
                >
                  {/* ── Thumbnail ──
                    Uses padding-bottom % trick: pb-[56.25%] = 16:9 ratio.
                    The <img> is absolute-inset so it always fills the box.
                    This prevents broken layout when images are slow/missing.
                  */}
                  <div className="relative w-full pb-[56.25%] overflow-hidden bg-[#1a1a1a] flex-shrink-0">
                    {item.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.thumbnail}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-serif text-white/10 text-5xl select-none">
                          ✦
                        </span>
                      </div>
                    )}

                    {/* Gradient scrim above image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/30 to-transparent pointer-events-none" />

                    {/* Date badge */}
                    <time
                      dateTime={item.pubDate}
                      className="absolute bottom-3 left-4 z-10 text-[10px] font-mono uppercase tracking-[0.18em] text-white/50"
                    >
                      {new Date(item.pubDate).toLocaleDateString("id-ID", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>

                  {/* ── Body ── */}
                  <div className="p-6 flex-grow flex flex-col gap-3">
                    <h3 className="font-serif text-xl md:text-2xl font-semibold leading-snug text-white/90 group-hover:text-white transition-colors duration-300 line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-white/45 text-sm leading-relaxed line-clamp-3 flex-grow font-light">
                      {getExcerpt(item.description)}
                    </p>

                    {/* CTA row */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/[0.06] mt-1">
                      <span className="text-xs font-mono uppercase tracking-[0.15em] text-white/35 group-hover:text-white/70 transition-colors duration-300">
                        Baca Selengkapnya
                      </span>
                      <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center text-xs text-white/35 group-hover:border-white/30 group-hover:text-white/80 group-hover:translate-x-0.5 transition-all duration-300">
                        →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 text-center bg-[#0a0a0a] border-t border-white/5 px-6">
        <h3 className="font-serif text-3xl mb-4 text-white/90">
          Seperti Biasa
        </h3>
        <p className="text-white/50 max-w-xl mx-auto leading-relaxed mb-8">
          Sebuah ruang personal untuk merayakan ketenangan dalam keseharian.
          Terima kasih telah mampir.
        </p>
        <p className="text-xs font-mono uppercase tracking-widest text-white/30">
          © {new Date().getFullYear()} Jurnal Personal. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}
