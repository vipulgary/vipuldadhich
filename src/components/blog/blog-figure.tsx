import { BlogVideo } from "@/components/blog/blog-video";
import type { BlogMedia } from "@/lib/blog";
import { sitePath } from "@/lib/seo";

export function BlogFigure({ media, priority = false }: { media: BlogMedia; priority?: boolean }) {
  return (
    <figure className={media.half ? "" : "md:col-span-2"}>
      {media.video ? (
        <BlogVideo
          src={sitePath(media.src)}
          poster={sitePath(media.video.poster)}
          alt={media.alt}
          seconds={media.video.seconds}
        />
      ) : (
        <a
          href={sitePath(media.src)}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-2xl border border-line-strong"
        >
          {/* A plain img keeps the lossless original instead of a recompressed copy. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sitePath(media.src)}
            width={1920}
            height={1080}
            alt={media.alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="h-auto w-full"
          />
          <span className="sr-only"> (opens the full-size image in a new tab)</span>
        </a>
      )}
      <figcaption className="mt-3 text-center text-sm leading-6 text-muted">{media.caption}</figcaption>
    </figure>
  );
}

export function BlogMediaGrid({ media, priority }: { media: BlogMedia[]; priority?: boolean }) {
  return (
    <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-6">
      {media.map((item) => (
        <BlogFigure key={item.src} media={item} priority={priority} />
      ))}
    </div>
  );
}
