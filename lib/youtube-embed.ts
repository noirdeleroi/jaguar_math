export function youtubeEmbedUrl(videoUrl: string, autoplay = false) {
  const url = new URL(videoUrl);
  const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  if (!videoId) return videoUrl;
  const offset = url.searchParams.get("start") ?? url.searchParams.get("t") ?? "";
  const seconds = /^(\d{1,6})s?$/.exec(offset)?.[1];
  const start = seconds && Number(seconds) > 0 ? "&start=" + Number(seconds) : "";
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0${start}${autoplay ? "&autoplay=1" : ""}`;
}
