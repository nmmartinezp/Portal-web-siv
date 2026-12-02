"use client";
import ImageKitProvider from "@shared/context/ImageKitProvider";
import { Image } from "@imagekit/next";
import Link from "next/link";
import {
  SiFacebook,
  SiYoutube,
  SiWhatsapp,
} from "@icons-pack/react-simple-icons";
import { ExternalLink } from "lucide-react";

function Footer() {
  return (
    <ImageKitProvider>
      <footer
        className={
          " w-full flex flex-col bg-[#182523] text-white px-2 md:px-14 max-md:pb-6"
        }
      >
        <div className="w-full flex max-md:flex-col justify-between items-center border-b-[0.5px] border-gray-700 max-md:py-6">
          <div
            className={`xl:h-[20dvh] max-xl:h-[10dvh] w-auto flex max-lg:flex-col lg:justify-start justify-center gap-1 items-center`}
          >
            <Image
              src={"/portalsiv/logos/logoChiquitania01.svg"}
              alt={"Logo de angel tallado de la pagina web Portal SIV"}
              loading={"lazy"}
              width={2000}
              height={2000}
              className="h-[60%] lg:h-[40%] xl:h-[75%] w-auto"
            />
            <h2 className="text-white max-xl:text-sm xl:text-xl font-black flex justify-between gap-2">
              {"Portal Siv".split("").map((letter, index) => (
                <span key={index} aria-hidden="true">
                  {letter}
                </span>
              ))}
            </h2>
          </div>
          <div className="h-full flex justify-center items-center py-8 max-xl:text-xs">
            <ul className="h-full flex justify-between items-start gap-8">
              <li className="hover:text-[#EA8522]">
                <Link href={"/"}>Inicio</Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"/historia"}>Historia</Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"/cultura"}>Cultura</Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"/territorio"}>Territorio</Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"/turismo"}>Turismo</Link>
              </li>
            </ul>
          </div>
          <div>
            <ul className="flex justify-between items-center gap-6">
              <li className="hover:text-[#EA8522]">
                <Link href={"#"}>
                  <SiFacebook />
                </Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"#"}>
                  <SiYoutube />
                </Link>
              </li>
              <li className="hover:text-[#EA8522]">
                <Link href={"#"}>
                  <SiWhatsapp />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="w-full [@media(min-height:1024px)]:md:h-[12dvh] [@media(min-height:1200px)]:md:h-[10dvh] h-[20dvh] flex max-md:flex-col max-md:items-center max-md:gap-3 md:justify-between pt-4 text-gray-400 max-xl:text-sm">
          <div className="flex gap-1">
            Sitio Web desarrollado por{" "}
            <Link
              href={"#"}
              className="h-auto flex justify-between gap-0.5 font-bold text-[#EA8522] hover:text-[#e9aa6c]"
            >
              NIKINEX
              <ExternalLink className="h-5 w-5" />
            </Link>
          </div>
          <div>San Ignacio de Velasco - Santa Cruz - Bolivia</div>
          <div>© 2026 Portal Siv</div>
        </div>
      </footer>
    </ImageKitProvider>
  );
}

export default Footer;
