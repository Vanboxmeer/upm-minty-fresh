import { useRef } from "react";
import "./home-rebrand.css";
import { useHomeEffects } from "./useHomeEffects";
import html from "./home-rebrand.html?raw";
import NewsCards from "./NewsCards";
import readingRaceIcon from "@/assets/apps/reading-race.png";
import coachDrillsIcon from "@/assets/apps/coachdrills.svg";
import nightlifeIcon from "@/assets/apps/everything-nightlife-mark.svg";
import alchemistIcon from "@/assets/apps/fullmedia-alchemist.svg";
import spinquestIcon from "@/assets/apps/spinquest-logo.png";

const markup = html.replace(/__RR__/g, readingRaceIcon).replace(/__SQ__/g, spinquestIcon).replace(/__CD__/g, coachDrillsIcon).replace(/__EN__/g, nightlifeIcon).replace(/__FA__/g, alchemistIcon);
const [before, after] = markup.split("<!--NEWS-->");

const HomeRebrand = () => {
  const ref = useRef<HTMLDivElement>(null);
  useHomeEffects(ref);
  return (
  <div
    ref={ref}
    className="upm-home"
    style={{ background: "#070b18", color: "#e8edf7", fontFamily: "'DM Sans', system-ui, sans-serif", lineHeight: 1.55, overflow: "hidden" }}
  >
    <div dangerouslySetInnerHTML={{ __html: before }} />
    <NewsCards />
    <div dangerouslySetInnerHTML={{ __html: after }} />
  </div>
  );
};

export default HomeRebrand;
