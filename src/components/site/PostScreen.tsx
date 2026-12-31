import { PhoneScreen, ScreenCard } from "@/components/site/Screens";

type Shot = { src: string; width: number; height: number; alt: string };

/** A real app screen inside a blog post, with its caption. */
export function PostScreen({ shot, caption }: { shot: Shot; caption: string }) {
  const tall = shot.height > shot.width * 1.6;
  return (
    <figure className="!my-12">
      <div
        className={`flex justify-center overflow-hidden rounded-[10px] bg-drywall px-5 ${
          tall ? "pt-10" : "py-10"
        }`}
      >
        {tall ? (
          <PhoneScreen shot={shot} width={300} cut={520} />
        ) : (
          <div className="w-full max-w-[440px]">
            <ScreenCard shot={shot} />
          </div>
        )}
      </div>
      <figcaption className="mt-4 text-[15px] leading-normal text-slate-600">
        {caption}
      </figcaption>
    </figure>
  );
}
