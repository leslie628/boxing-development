export const getVideoEmbedUrl = (url: string): string | null => {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    // YouTube
    if (hostname === "youtube.com" || hostname === "www.youtube.com") {
      const videoId = parsedUrl.searchParams.get("v");
      return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    if (hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`;
    }

    // Vimeo
    if (hostname === "vimeo.com" || hostname === "www.vimeo.com") {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean).pop();

      return videoId && /^\d+$/.test(videoId)
        ? `https://player.vimeo.com/video/${videoId}`
        : null;
    }

    return null;
  } catch {
    return null;
  }
};