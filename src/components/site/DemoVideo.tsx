import { AdVideo } from "@/components/AdVideo";
import { demoVideo } from "@/lib/content";

/** The demo video: one paid job, in Joe's own voice. Loads only on a click. */
export function DemoVideo({
  className = "",
  priority = false,
}: {
  className?: string;
  /** True only where it's near the top of the page. */
  priority?: boolean;
}) {
  return (
    // Never taller than the window, so the whole picture and its controls fit.
    <div
      className={`mx-auto max-w-[calc((100svh-7rem)*16/9)] ${className}`.trim()}
    >
      <AdVideo
        url={demoVideo.url}
        poster={demoVideo.poster}
        captions={demoVideo.captions}
        title={demoVideo.title}
        duration={demoVideo.duration}
        priority={priority}
        fallback={null}
      />
    </div>
  );
}
