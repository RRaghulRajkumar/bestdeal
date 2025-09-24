import HeroCarousel from "@/components/HeroCarousel";
import Searchbar from "@/components/Searchbar";
import Image from "next/image";
import { getAllProducts } from "@/lib/actions";
import ProductsCard from "@/components/ProductsCard";
export const revalidate = 10;
export default async function Home() {
  const allProduct = await getAllProducts();
 
  return (
    <div className="bg-[#FF9900] ">
      <section className="px-6  md:px-20 py-24">
        <div className="flex max-xl:flex-col gap-6">
          <div className="flex flex-col justify-center">
              <Image
                src="/assets/icons/new-logo.svg"
                alt="arrow-right"
                width={210}
                height={210}
              />
            <h1 className="head-text">
            Be a  
              <span className="text-primary"> 1%</span>
              Shopper
            </h1>
            <p className="mt-6">
            Supercharge your  <span className="text-primary"> Product strategy </span> and Ignite Growth with simple, <span className="text-primary" > DIY Analytics</span> that let you <span className="text-primary"> Connect </span>, <span className="text-primary">Engage</span>, and build <span className="text-primary">Loyalty</span>
            </p>
            <Searchbar />
          </div>
          <HeroCarousel />
        </div>
      </section>
      <section className="trending-section">
        <h2 className="section-text">Trending</h2>
        <div className="flex flex-wrap gap-x-8 gap-y-16">
          {allProduct?.map((product) => (
           <ProductsCard key={product.id} product={product}/>
          ))}
        </div>
      </section>
    </div>
  );
}
