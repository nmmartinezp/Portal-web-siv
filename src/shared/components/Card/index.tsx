import { Image } from "@imagekit/next";
import { ChevronRight } from "lucide-react";
import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import { CardProps } from "./Card.types";

function Card({ children, imageSrc, imageAlt, className = "" }: CardProps) {
  return (
    <div
      className={`relative w-full h-full rounded-lg md:rounded-2xl bg-linear-to-t from-[#0b1117df] via-[#0b111780] to-[#0b111700] ${className}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={2000}
        height={2000}
        loading={"eager"}
        className="-z-20 absolute w-full h-full object-cover object-center saturate-150 brightness-90 rounded-lg md:rounded-2xl"
      />
      <div className="w-full h-full flex max-md:justify-between">
        <div className="w-[75%] [@media(min-height:1024px)]:md:w-[95%] h-full flex flex-col gap-0.5 md:gap-2 justify-center md:justify-end px-6 py-3">
          {children}
        </div>
        <div className="md:hidden w-[15%] h-full flex justify-center items-end pb-7">
          <ChevronRight className="text-white" size={28} />
        </div>
      </div>
    </div>
  );
}

Card.Header = Header;
Card.Content = Content;
Card.Footer = Footer;

export default Card;
