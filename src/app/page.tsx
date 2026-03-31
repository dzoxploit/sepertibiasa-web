import HeroSlider from "./components/HeroSlider";
import VideoSection from "./components/VideoSection";
import BlogList from "./components/BlogList";

async function getPosts() {
  const res = await fetch(
    "https://api.rss2json.com/v1/api.json?rss_url=https://sepertibiasa.medium.com/feed",
    { next: { revalidate: 3600 } },
  );

  return res.json();
}

export default async function Home() {
  const data = await getPosts();

  return (
    <main>
      {/* HERO */}
      <HeroSlider />

      {/* PARALLAX VIDEO */}
      <VideoSection />

      {/* BLOG */}
      <BlogList items={data.items} />

      {/* FOOTER */}
      <footer className="py-20 text-center border-t border-white/10">
        <h3 className="font-serif text-3xl">Seperti Biasa</h3>
        <p className="text-white/40 mt-4">Cerita kecil tentang bertahan.</p>
      </footer>
    </main>
  );
}
