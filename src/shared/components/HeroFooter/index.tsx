import { Image } from "@imagekit/next";
import { ReactNode } from "react";

function HeroFooter({
  title,
  subtitle,
  ImageSrc,
  ImageAlt,
  footerContent,
  className = "",
}: {
  title: string;
  subtitle: string;
  ImageSrc: string;
  ImageAlt: string;
  footerContent: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-center items-center gap-3 bg-black/30 text-white ${className}`}
    >
      <Image
        src={ImageSrc}
        alt={ImageAlt}
        width={2000}
        height={2000}
        className="-z-20 absolute w-full h-full object-cover object-center saturate-150 brightness-90"
      />
      <h3 className="flex justify-center items-center max-md:text-xs tracking-[0.3rem]">
        {subtitle}
      </h3>
      <h2 className="flex justify-center items-center text-xl md:text-3xl font-bold">
        {title}
      </h2>
      <div className="flex justify-center items-center">{footerContent}</div>
    </div>
  );
}

export default HeroFooter;
