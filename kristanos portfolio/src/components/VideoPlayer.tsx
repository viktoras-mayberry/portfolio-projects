import { useEffect, useRef, useState } from 'react';
import { Play, AlertCircle, Pause, Volume2, VolumeX } from 'lucide-react';
import { cloudinaryVideoSrc, cloudinaryPosterUrl } from '@/data/portfolio';

interface VideoPlayerProps {
  publicId: string;
  title: string;
  /** Rendered before the user clicks play. */
  poster?: string;
  /** Start playing as soon as the player mounts (used in the modal). */
  autoPlay?: boolean;
}

export default function VideoPlayer({ publicId, title, poster, autoPlay = false }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(autoPlay);
  const [ready, setReady] = useState(false);
  const [errored, setErrored] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const posterUrl = poster ?? cloudinaryPosterUrl(publicId);

  // Once the <video> element exists, start it — with sound if the browser
  // allows, otherwise muted so the visitor still sees it play.
  useEffect(() => {
    if (!started) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {
        // Still blocked — the visitor can press play manually.
      });
    });
  }, [started]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
  };

  if (errored) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full bg-ink-900 text-center px-6">
        <AlertCircle className="w-8 h-8 text-ink-400 mb-3" />
        <p className="text-white font-display font-semibold mb-1">{title}</p>
        <p className="text-ink-400 text-sm">
          This video could not be loaded. Please try again later.
        </p>
      </div>
    );
  }

  if (!started) {
    return (
      <button
        type="button"
        onClick={() => setStarted(true)}
        aria-label={`Play video: ${title}`}
        className="group relative block w-full h-full bg-ink-900 text-left"
      >
        <img
          src={posterUrl}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex items-center justify-center w-16 h-16 rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play className="w-6 h-6 text-ink-900 fill-ink-900 ml-1" />
          </span>
        </span>
        <span className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-ink-950/70 to-transparent">
          <span className="block font-display font-semibold text-white">{title}</span>
        </span>
      </button>
    );
  }

  return (
    <div className="relative w-full h-full bg-black group/video">
      {!ready && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      )}
      <video
        ref={videoRef}
        src={cloudinaryVideoSrc(publicId)}
        poster={posterUrl}
        playsInline
        preload="metadata"
        onLoadedData={() => setReady(true)}
        onPlaying={() => {
          setReady(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onError={() => setErrored(true)}
        onClick={togglePlay}
        className="absolute inset-0 w-full h-full object-contain cursor-pointer"
      />
      {ready && (
        // Controls fade out during playback on hover devices; on touch screens
        // and while paused they stay visible so mute/play are always reachable.
        <div
          className={`absolute bottom-0 left-0 right-0 flex items-center gap-2 p-3 bg-gradient-to-t from-black/70 to-transparent transition-opacity ${
            playing
              ? 'opacity-0 group-hover/video:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100'
              : 'opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause' : 'Play'}
            className="w-9 h-9 rounded-full bg-white/90 text-ink-900 flex items-center justify-center hover:bg-white transition-colors"
          >
            {playing ? (
              <Pause className="w-4 h-4 fill-ink-900" />
            ) : (
              <Play className="w-4 h-4 fill-ink-900 ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="w-9 h-9 rounded-full bg-white/90 text-ink-900 flex items-center justify-center hover:bg-white transition-colors"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <span className="ml-auto text-xs text-white/80 pr-2 hidden sm:block">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
