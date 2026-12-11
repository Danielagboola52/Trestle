import { useState } from "react";
import { Play, Video } from "lucide-react";
import siteConfig from "../config/siteConfig";
import SectionHeading from "./SectionHeading";

// Pulls the video ID out of the common kinds of YouTube links
function getYouTubeId(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1);
    if (u.hostname.includes("youtube.com")) {
      if (u.pathname === "/watch") return u.searchParams.get("v");
      const match = u.pathname.match(/^\/(embed|shorts|live)\/([^/?]+)/);
      if (match) return match[2];
    }
  } catch {
    // not a valid URL, fall through
  }
  return null;
}

export default function VideoSection({ id, heading, text, dark = false }) {
  const [playing, setPlaying] = useState(false);
  const videoId = getYouTubeId(siteConfig.youtubeVideoUrl);

  return (
    <section
      id={id}
      className={`px-4 py-16 sm:py-20 ${dark ? "bg-forest" : "bg-mint"}`}
    >
      <div className="mx-auto max-w-4xl">
        <SectionHeading title={heading} text={text} light={dark} />

        <div className="mt-10 aspect-video overflow-hidden rounded-2xl bg-navy shadow-xl ring-4 ring-gold/40">
          {videoId && playing ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title="Trestle project video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : videoId ? (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group flex h-full w-full flex-col items-center justify-center gap-4 bg-brand text-white"
              aria-label="Play the Trestle project video"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-brand shadow-lg transition group-hover:scale-110">
                <Play size={36} className="ml-1" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold">Watch the video</span>
            </button>
          ) : (
            // Placeholder shown until youtubeVideoUrl is set in siteConfig.js
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-white">
              <Video size={48} className="text-gold" aria-hidden="true" />
              <p className="text-lg font-semibold">
                Our project video will appear here soon.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}