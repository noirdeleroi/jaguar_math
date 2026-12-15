export function youtubeEmbedUrl(videoUrl: string, autoplay = false) {
  const url = new URL(videoUrl);
  const videoId = url.hostname === "youtu.be" ? url.pathname.slice(1) : url.searchParams.get("v");
  if (!videoId) return videoUrl;
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0${autoplay ? "&autoplay=1" : ""}`;
}
