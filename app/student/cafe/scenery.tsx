import { useEffect, useState } from "react";
import { cafePeriod, type CafePeriod } from "./time";
import s from "./scenery.module.css";

export function Scenery({ initialPeriod }: { initialPeriod: CafePeriod }) {
  const [period, setPeriod] = useState(initialPeriod);
  useEffect(() => {
    function update() {
      setPeriod(cafePeriod(new Date()));
    }
    update();
    const timer = setInterval(update, 60_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  const dark = period === "night" || period === "evening";
  return (
    <div className={s.scene} data-period={period} aria-hidden="true">
      <div className={s.panorama}>
        {dark && <div className={s.stars} />}
        <div className={s.orb} />
        <div className={s.clouds} />
        {!dark && (
          <svg className={s.birds} viewBox="0 0 36 16" fill="#47263d" shapeRendering="crispEdges">
            <path d="M0 0h3v1h2v1h2V1h2V0h3v1H9v1H7v2H5V2H3V1H0z"/>
            <path d="M15 6h3v1h2v1h2V7h2V6h3v1h-3v1h-2v2h-2V8h-2V7h-3z"/>
            <path d="M5 12h3v1h2v1h2v-1h2v-1h3v1h-3v1h-2v2h-2v-2H8v-1H5z"/>
          </svg>
        )}
        <div className={s.hills} />
        <div className={s.interior} />
      </div>
      <div className={s.barista} />
      <div className={s.tabby} />
      <div className={s.plant} />
    </div>
  );
}
