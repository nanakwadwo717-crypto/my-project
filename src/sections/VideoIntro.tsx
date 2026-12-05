import { useRef, useState, type SyntheticEvent } from 'react';
import { LoaderCircle, Pause, Play, Volume2 } from 'lucide-react';
import { media } from '@/lib/media';

export function VideoIntro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const updatePlaying = (event: SyntheticEvent<HTMLVideoElement>) => {
    setIsPlaying(!event.currentTarget.paused);
  };

  return (
    <section className="bg-navy-800 py-20 lg:py-28">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan">See it in motion</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Welcome to the Future of Teaching and Learning.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-200">
              A glimpse into a school day made more connected — where teachers prepare with
              confidence, students explore with curiosity and every small win adds up.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {['Study together', 'Prepare smarter', 'Grow every day'].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-navy-100"
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs text-navy-400">
              <Volume2 className="h-4 w-4 text-cyan" />
              Video starts silent and never autoplays.
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black shadow-lift">
            <video
              ref={videoRef}
              className="aspect-video w-full object-cover"
              controls
              playsInline
              preload="metadata"
              poster={media.videoPoster}
              onPlay={updatePlaying}
              onPause={updatePlaying}
              onEnded={updatePlaying}
              onWaiting={() => setIsLoading(true)}
              onCanPlay={() => setIsLoading(false)}
              aria-label="NOVAKORA EDU introduction video"
            >
              <source src={media.videos.collaborativeLearning} type="video/mp4" />
              Your browser does not support the video element.
            </video>
            {isLoading && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/25">
                <LoaderCircle className="h-8 w-8 animate-spin text-white" />
              </div>
            )}
            {!isPlaying && !isLoading && (
              <button
                type="button"
                onClick={togglePlayback}
                className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-royal-600 shadow-lift transition-transform hover:scale-110"
                aria-label="Play introduction video"
              >
                <Play className="ml-1 h-6 w-6 fill-current" />
              </button>
            )}
            <div className="pointer-events-none absolute bottom-12 left-5 rounded-lg border border-white/15 bg-navy-800/80 px-3 py-2 backdrop-blur">
              <p className="text-xs font-semibold text-white">NOVAKORA EDU</p>
              <p className="mt-0.5 text-[10px] text-navy-200">Intelligent Teaching. Limitless Learning.</p>
            </div>
            {!isPlaying && !isLoading && <Pause className="sr-only" />}
          </div>
        </div>
      </div>
    </section>
  );
}
