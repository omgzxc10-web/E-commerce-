import Hero from "./components/storefront/Hero/hero";
import Categories from "./components/storefront/category/category";
import LimitedProducts from "./components/storefront/limitedProducts/limitedProducts";


export default function Home() {
  return (
    <main>
      <Hero />
      <Categories />
      <LimitedProducts />
    </main>
  );
}