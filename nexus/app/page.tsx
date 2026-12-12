import Hero from "./components/storefront/Hero/hero";
import Categories from "./components/storefront/category/category";
import LimitedProducts from "./components/storefront/limitedProducts/limitedProducts";
import Collection from "./components/storefront/CollectionShowcase/CollectionShowcase";
import Trendingnow from "./components/storefront/Trendingnow/Trendingnow";
import Sportlight from "./components/storefront/Sportlight/Sportlight";
import NexusCustomstudio from "./components/storefront/NexusCustomStudio/NexusCustomStudio";
import NexusBenefits from "./components/storefront/NexusBenefits/NexusBenefits"

export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <LimitedProducts />
      <Collection />
      <Trendingnow />
      <Sportlight />
      <NexusCustomstudio />
      <NexusBenefits />
    </main>
  );
}