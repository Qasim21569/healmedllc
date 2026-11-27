import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { Heal365, HomeShop, Lifecycle } from "@/components/sections/home/HomeSections";
import { Statement } from "@/components/sections/home/Statement";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";
import { WhoWeAre } from "@/components/sections/home/WhoWeAre";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/");

/** Home: brand → light → surface → light → brand → tint → dark → surface → (brand footer). */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Statement />
      <WhatWeDo />
      <BrandMarquee />
      <Heal365 />
      <Lifecycle />
      <WhoWeAre />
      <HomeShop />
    </>
  );
}
