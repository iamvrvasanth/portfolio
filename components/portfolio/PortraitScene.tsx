import Image from "next/image";

import { portfolioContent, profile } from "@/data/profile";

export function PortraitScene() {
  return (
    <div className="hero-portrait-frame">
      <div aria-hidden="true" className="portrait-glow" />
      <Image
        src={profile.photoPath}
        alt={portfolioContent.hero.portraitAlt}
        width={864}
        height={1567}
        preload
        sizes="(max-width: 767px) 88vw, (max-width: 1280px) 46vw, 520px"
        className="portrait-image"
      />
    </div>
  );
}
