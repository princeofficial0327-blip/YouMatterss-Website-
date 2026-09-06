/**
 * Video source analyzer and embed url parser
 * Supports:
 * - Direct MP4 / WebM / OGG / Cloudfront / S3 / data: / blob:
 * - YouTube standard, short, and embed URLs
 * - Vimeo video links
 */

export interface ParsedVideoSource {
  type: 'html5' | 'youtube' | 'vimeo';
  src: string;
}

export function parseVideoSource(rawUrl: string): ParsedVideoSource {
  if (!rawUrl) {
    return { type: 'html5', src: '' };
  }

  const trimmed = rawUrl.trim();

  // YouTube matchers
  const ytMatch = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/i
  );
  if (ytMatch && ytMatch[1]) {
    return {
      type: 'youtube',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`,
    };
  }

  // Vimeo matcher
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/([^\/]*)\/videos\/|album\/(\d+)\/video\/|video\/|)(\d+)/i);
  if (vimeoMatch && vimeoMatch[3]) {
    return {
      type: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[3]}?autoplay=1&dnt=1`,
    };
  }

  // Direct HTML5 video (.mp4, .webm, data:video, blob:, etc.)
  return {
    type: 'html5',
    src: trimmed,
  };
}
