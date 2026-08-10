import { useEffect, useRef, useState } from 'react';
import { ExternalLink, AlertCircle, Play } from 'lucide-react';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '@/lib/youtube';

interface VideoPlayerProps {
  url: string;          // any YouTube URL or video ID
  watchUrl?: string;    // optional explicit fallback URL
  thumbnail?: string;
  title: string;
}

/**
 * Robust YouTube player:
 * 1. Normalizes any YouTube URL → /embed/ format.
 * 2. Renders iframe; if it fails to load (blocked / removed) within 6s,
 *    automatically swaps to a "Watch on YouTube" fallback card.
 * 3. If URL can't be normalized at all, shows the fallback immediately.
 */
export default function VideoPlayer({ url, watchUrl, thumbnail, title }: VideoPlayerProps) {
  const embedUrl = getYouTubeEmbedUrl(url);
  const externalUrl = watchUrl || getYouTubeWatchUrl(url);
  const [failed, setFailed] = useState(!embedUrl);
  const [loaded, setLoaded] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!embedUrl || loaded || failed) return;
    // If iframe doesn't fire onLoad within 6s, assume it's blocked.
    timeoutRef.current = window.setTimeout(() => {
      if (!loaded) setFailed(true);
    }, 6000);
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [embedUrl, loaded, failed]);

  if (failed || !embedUrl) {
    return (
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center group block"
      >
        {thumbnail && (
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          />
        )}
        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
          <div className="h-14 w-14 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="h-6 w-6 text-primary-foreground fill-current ml-0.5" />
          </div>
          <div>
            <p className="text-sm font-medium flex items-center gap-1.5 justify-center">
              <ExternalLink className="h-3.5 w-3.5" />
              Watch on YouTube
            </p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 justify-center">
              <AlertCircle className="h-3 w-3" />
              Embedded playback unavailable
            </p>
          </div>
        </div>
      </a>
    );
  }

  return (
    <div className="space-y-2">
      <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          onLoad={() => {
            setLoaded(true);
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
          }}
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <a
        href={externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        Video not loading? Watch on YouTube
      </a>
    </div>
  );
}
