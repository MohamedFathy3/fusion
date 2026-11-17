import { useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero.mp4.asset.json";
import heroWebm from "@/assets/hero.webm.asset.json";
import whiteLogo from "@/assets/logo-white.png.asset.json";
import defaultHeroVideo from "@/assets/Software_company_hero_video_crea…_20261023184930.mp4?url";
import defaultHeroPoster from "@/assets/Websites & Applications Tech Workspace.png";
import type { Language } from "./types";
import { getPageCopy, useCMS } from "@/lib/cms";

export function ShowcaseHero({ language }: { language: Language }) {
  const { config } = useCMS();
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoSource = config.hero.video || defaultHeroVideo;
  const posterSource = config.hero.poster || defaultHeroPoster;
  const heroTitle =
    config.hero.title[language].trim() ||
    (language === "ar"
      ? "مواقع وتطبيقات وحلول ERP للشركات الطموحة"
      : "Websites, Apps & ERP Solutions for Ambitious Businesses");
  const heroTagline =
    config.hero.subtitle[language].trim() ||
    (language === "ar" ? "ابنِ بذكاء. وانطلق للأمام." : "Build smarter. Move forward.");

  const toggleVideo = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  return (
    <section
      className="video-section"
      aria-label={getPageCopy(config, "home", "heroLabel", language)}
    >
      {videoSource ? (
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted={muted}
          loop
          playsInline
          preload="metadata"
          poster={posterSource}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          {videoSource === hero.url ? <source src={heroWebm.url} type="video/webm" /> : null}
          <source src={videoSource} type="video/mp4" />
        </video>
      ) : (
        <div className="hero-video hero-static" aria-hidden="true" />
      )}
      <svg
        className="video-waves"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="video-wave-soft"
          d="M0 20 C300 60 460 150 720 120 C1020 95 1190 30 1440 10 L1440 180 L0 180 Z"
        />
        <path
          className="video-wave-brand"
          d="M0 42 C310 82 470 166 740 145 C1030 125 1200 48 1440 32 L1440 180 L0 180 Z"
        />
        <path
          className="video-wave-base"
          d="M0 60 C320 100 480 180 750 156 C1040 133 1210 65 1440 58 L1440 180 L0 180 Z"
        />
      </svg>
      <div className="hero-copy-overlay">
        <h1 id="home-hero-title">{heroTitle}</h1>
        <p>{heroTagline}</p>
      </div>
      <img
        src={config.brand.whiteLogo || whiteLogo.url}
        className="video-brand"
        alt={config.brand.name}
      />
    </section>
  );
}
