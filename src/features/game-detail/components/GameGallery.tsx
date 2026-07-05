import { useState } from 'react';
import { Play, X } from 'lucide-react';
import type { Screenshot, Trailer } from '@/types/game';

export function GameGallery({
  coverImage,
  screenshots,
  trailers,
}: {
  coverImage: string | null;
  screenshots: Screenshot[];
  trailers: Trailer[];
}) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const thumbs = [
    ...trailers.map((t) => ({ type: 'video' as const, thumb: t.thumbnailUrl, src: t.videoUrl })),
    ...screenshots.map((s) => ({ type: 'image' as const, thumb: s.imageUrl, src: s.imageUrl })),
  ].slice(0, 3);

  return (
    <div>
      <div className="aspect-video w-full overflow-hidden rounded-md bg-bg-surface">
        {coverImage && <img src={coverImage} alt="" className="h-full w-full object-cover" />}
      </div>

      {thumbs.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-3">
          {thumbs.map((item, i) => (
            <button
              key={i}
              onClick={() => item.type === 'video' && setActiveVideo(item.src)}
              className="relative aspect-video overflow-hidden rounded-sm bg-bg-surface"
              aria-label={item.type === 'video' ? 'Play trailer' : 'View screenshot'}
            >
              <img src={item.thumb} alt="" className="h-full w-full object-cover" />
              {item.type === 'video' && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="h-6 w-6 fill-white text-white" aria-hidden="true" />
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Trailer"
        >
          <button
            onClick={() => setActiveVideo(null)}
            aria-label="Close trailer"
            className="absolute right-6 top-6 text-white"
          >
            <X className="h-8 w-8" />
          </button>
          <video
            src={activeVideo}
            controls
            autoPlay
            className="max-h-[80vh] w-full max-w-4xl rounded-md"
          >
            <track kind="captions" />
          </video>
        </div>
      )}
    </div>
  );
}
