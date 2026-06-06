import { useState } from "react";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

const categories = ["All", "Agrochemical", "Harvest Sacks", "Equipment"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter by category AND search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Page Header */}
      <div className="bg-[#2D6A4F] py-14 px-6 text-center">
        <p className="text-[#E9A61A] text-sm uppercase tracking-widest mb-2">
          Our Store
        </p>
        <h1 className="text-4xl font-bold text-white">All Products</h1>
        <p className="text-green-200 mt-2 text-sm">
          Quality farm supplies for every need
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Search + Filter Row */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-80 px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#2D6A4F] bg-white text-[#1C1A14]"
          />

          {/* Category Filter Buttons */}
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 
                  ${
                    activeCategory === category
                      ? "bg-[#2D6A4F] text-white"
                      : "bg-white text-[#2D6A4F] border border-[#2D6A4F] hover:bg-[#2D6A4F] hover:text-white"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-gray-500 text-sm mb-6">
          Showing {filteredProducts.length} product
          {filteredProducts.length !== 1 ? "s" : ""}
        </p>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🌱</p>
            <h3 className="text-xl font-semibold text-[#1C1A14] mb-2">
              No products found
            </h3>
            <p className="text-gray-500 text-sm">
              Try a different search or category
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 px-6 py-2 bg-[#2D6A4F] text-white rounded-full text-sm hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
