import { ReactNode } from "react";
import Link from "next/link";
import { Image } from "@imagekit/next";

function CardSuggestion({
  title,
  description,
  imageSrc,
  imageAlt,
  href,
  footer,
  className,
}: {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-full h-full flex flex-col items-start justify-center md:justify-start ${className}`}
    >
      <Link
        href={href}
        className="w-full h-[65%] pb-2 rounded-lg md:rounded-xl overflow-hidden"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={2000}
          height={2000}
          className="w-full h-full object-cover object-center rounded-lg md:rounded-xl transition-transform ease-in-out duration-500 hover:scale-110 hover:brightness-105 saturate-150"
        />
      </Link>
      <h2 className="font-bold">{title}</h2>
      <p>{description}</p>
      <div className="flex gap-1 justify-start items-center pt-1">{footer}</div>
    </div>
  );
}

export default CardSuggestion;
