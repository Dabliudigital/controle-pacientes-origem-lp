import { Autoridade } from "@/components/sections/Autoridade";
import { Bonus } from "@/components/sections/Bonus";
import { CtaIntermediario } from "@/components/sections/CtaIntermediario";
import { Dor } from "@/components/sections/Dor";
import { Entregaveis } from "@/components/sections/Entregaveis";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Garantia } from "@/components/sections/Garantia";
import { Hero } from "@/components/sections/Hero";
import { Metodo } from "@/components/sections/Metodo";
import { OfertaFinal } from "@/components/sections/OfertaFinal";
import { ParaQuem } from "@/components/sections/ParaQuem";
import { ProvaSocial } from "@/components/sections/ProvaSocial";
import { ProvaSocialCompleta } from "@/components/sections/ProvaSocialCompleta";
import { StackValor } from "@/components/sections/StackValor";
import { Suporte } from "@/components/sections/Suporte";
import { StickyMobileCta } from "@/components/StickyMobileCta";

export default function Home() {
  return (
    <>
      <main className="pb-20 md:pb-0">
        <Hero />
        <Dor />
        <ProvaSocial />
        <CtaIntermediario />
        <Metodo />
        <ParaQuem />
        <Entregaveis />
        <Bonus />
        <StackValor />
        <ProvaSocialCompleta />
        <Suporte />
        <Garantia />
        <Autoridade />
        <Faq />
        <OfertaFinal />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
