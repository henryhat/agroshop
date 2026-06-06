import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import products from "../data/products";

const ProductsSection = () => {
  //shows the featured products
  const featured = products.slice(0, 6);
  
  // console.log("products:", products); // add this
  // console.log("featured:", featured); 
  return (
    <section className="bg-[#F7F4EE] py-16 px-6">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto">
        <p className="text-[#E9A61A] text-sm uppercase tracking-widest font-semibold mb-2">
          What We Offer
        </p>
        <div className="flex items-end justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1A14]">
            Featured Products
          </h2>
          <Link
            to="/shop"
            className="text-[#2D6A4F] font-semibold hover:text-[#E9A61A] transition-colors hidden md:block"
          >
            View All →
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile View All button */}
        <div className="mt-10 text-center md:hidden">
          <Link
            to="/shop"
            className="inline-block bg-[#2D6A4F] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
