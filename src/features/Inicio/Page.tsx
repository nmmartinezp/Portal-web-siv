import Hero from "@shared/components/Hero";
import Card from "@shared/components/Card";
import CardSuggestion from "./components/CardSuggestion";
import HeroFooter from "@/shared/components/HeroFooter";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Image } from "@imagekit/next";
import ImageKitProvider from "@shared/context/ImageKitProvider";
import tpd from "./data/targetspage";
import tsd from "./data/targetsuggestion";

export default function Page() {
  return (
    <ImageKitProvider>
      <main>
        <Hero
          bgImage="/portalsiv/fotos/lugares/iglesia%20catedral/catedralSiv.webp"
          bgAlt="Iglesia Catedral de San Ignacio de Velasco"
          SdImage="/portalsiv/frases/frase1.svg"
          SdAlt="Imagen de Frase para seccion de bienvenida"
        >
          <Hero.Header
            title="Historia, cultura y naturaleza en un solo lugar"
            subtitle="SAN IGNACIO DE VELASCO"
          />
          <Hero.Content>
            Descubre la esencia de un pueblo que conserva sus raices, su gente y
            sus tradiciones.
          </Hero.Content>
          <Hero.Footer>
            <Link
              href={"/cultura"}
              className="flex justify-center items-center gap-2 bg-[#EA8522] hover:bg-[#ae651b] text-black max-lg:text-xs font-semibold rounded-3xl px-6 py-2 lg:py-3"
            >
              <span className="max-lg:hidden">Explora el pueblo</span>
              <span className="lg:hidden">Mas del pueblo</span>
              <ArrowRight className="h-[75%]" />
            </Link>
          </Hero.Footer>
        </Hero>
        <section className="w-full pt-8 flex flex-col gap-8">
          <div className="w-full [@media(min-height:1024px)]:md:h-[24dvh] [@media(min-height:1024px)]:md:px-16 md:h-[46dvh] px-4 md:px-28">
            <div className="w-full h-full grid grid-cols-12 gap-2 md:gap-6">
              {tpd.map((target) => (
                <div
                  key={target.title + "-tgdc"}
                  className="max-md:h-[15dvh] col-span-12 md:col-span-4 scroll-reveal"
                >
                  <Card
                    key={target.title + "-tgd"}
                    imageSrc={target.imageSrc}
                    imageAlt={target.imageAlt}
                    className=""
                  >
                    <Card.Header
                      icon={<target.icon className="md:w-11 md:h-11" />}
                      title={target.title}
                    />
                    <Card.Content>{target.content}</Card.Content>
                    <Card.Footer>
                      <Link
                        href={target.href}
                        className="flex justify-start items-center gap-2 text-gray-200 hover:text-[#EA8522] max-md:text-xs"
                      >
                        <span className="">Ver mas</span>
                        <ArrowRight size={18} />
                      </Link>
                    </Card.Footer>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          <div className="scroll-reveal w-full [@media(min-height:1024px)]:md:h-[20dvh] md:h-[46dvh] flex max-md:flex-col justify-between bg-[#F2EFE7]">
            <div className="flex flex-col gap-4 justify-center items-start [@media(min-height:1024px)]:md:pl-16 px-4 md:pl-28 py-10 [@media(min-width:1320px)]:pr-28 text-[#395345]">
              <div className="flex flex-col">
                <h3 className="scroll-reveal [@media(min-height:1024px)]:md:text-[0.6rem] text-xs tracking-[0.3rem]">
                  NUESTRA ESENCIA
                </h3>
                <h2 className="scroll-reveal [@media(min-height:1024px)]:md:text-xl text-2xl lg:text-3xl font-bold">
                  San Ignacio de Velasco
                </h2>
              </div>
              <div className="scroll-reveal flex flex-col gap-2 max-lg:text-xs max-md:text-justify">
                <p>
                  Cuna de historia,fe y tradición, Este pueblo ubicado en la
                  chiquitania boliviana, es un encuentro entre la cultura
                  jesuítica, la riqueza natural y la calidez de su gente.
                </p>
                <p className="[@media(min-height:1024px)]:md:hidden">
                  Cada rincon cuenta con una historia, cada festividad mantiene
                  viva nuestra identidad y cada paisaje invita a ser
                  descubierto.
                </p>
              </div>
              <Link
                href={"/historia"}
                className="scroll-reveal w-fit max-md:w-full flex justify-center items-center gap-2 bg-[#3B5948] hover:bg-[#273c30] text-white max-lg:text-xs font-semibold rounded-3xl px-6 py-2 lg:py-3"
              >
                <span>Conoce mas de San Ignacio</span>
                <ArrowRight className="h-[75%]" />
              </Link>
            </div>
            <Image
              src={
                "/portalsiv/fotos/lugares/iglesia catedral/Iglesicatedralconfraserecorte.webp"
              }
              alt={"Iglesia catedral de San Ignacio de Velasco con frase"}
              width={2000}
              height={2000}
              loading={"eager"}
              className="scroll-reveal h-full w-auto max-md:border-t-10 max-md:border-dashed max-md:border-white"
            />
          </div>
          <div className="w-full flex flex-col [@media(min-height:1024px)]:md:px-16 px-4 md:px-28 text-[#395345]">
            <div className="flex justify-start items-center">
              <h3 className="[@media(min-height:1024px)]:md:text-[0.6rem] text-[0.6rem] md:text-xs tracking-[0.3rem]">
                LUGARES DESTACADOS
              </h3>
            </div>
            <div className="flex justify-between items-center">
              <h2 className="scroll-reveal [@media(min-height:1024px)]:md:text-xl lg:text-3xl font-bold">
                Imperdibles en tu exploración
              </h2>
              <Link
                href={"/turismo"}
                className="flex justify-start items-center gap-2 hover:text-[#EA8522] max-md:text-xs"
              >
                <span className="scroll-reveal max-md:hidden border-b-2 pb-0.5 border-[#395345] hover:border-[#EA8522]">
                  Ver todos los atractivos
                </span>
                <span className="md:hidden border-b-2 pb-0.5 border-[#395345] hover:border-[#EA8522]">
                  Todos
                </span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="w-full max-md:pt-4 pt-4 h-[38dvh] [@media(min-height:1024px)]:md:pt-6 [@media(min-height:1024px)]:md:h-[30dvh] [@media(min-height:1200px)]:md:h-[22dvh] md:h-[46dvh] max-md:flex max-md:overflow-x-auto scrollbar-none md:grid md:grid-cols-12 gap-5">
              {tsd.map((target) => (
                <CardSuggestion
                  key={target.title + "tsd"}
                  title={target.title}
                  description={target.description}
                  imageSrc={target.imageSrc}
                  imageAlt={target.imageAlt}
                  href={target.href}
                  footer={
                    <>
                      <target.footericon />
                      {target.footercontent}
                    </>
                  }
                  className="scroll-reveal max-md:w-[60dvw] max-md:shrink-0 md:col-span-3"
                />
              ))}
            </div>
          </div>
          <div className="scroll-reveal w-full h-[30dvh] [@media(min-height:1024px)]:md:h-[25dvh] [@media(min-height:1200px)]:md:h-[22dvh] md:h-[32dvh]">
            <HeroFooter
              title="San Ignacio de Velasco te espera"
              subtitle="VEN, DESCUBRE Y VIVE"
              ImageSrc="/portalsiv/fotos/lugares/plaza principal/plazaPrincipalSiv.webp"
              ImageAlt="Plaza principal de San Ignacio de Velasco durante la noche"
              footerContent={
                <Link
                  href={"/turismo"}
                  className="flex justify-center items-center gap-2 bg-[#EA8522] hover:bg-[#ae651b] text-gray-800 max-lg:text-xs rounded-3xl px-6 py-2 lg:py-3"
                >
                  <span className="">Animate al viaje</span>
                  <ArrowRight className="h-[75%]" />
                </Link>
              }
            />
          </div>
        </section>
      </main>
    </ImageKitProvider>
  );
}
