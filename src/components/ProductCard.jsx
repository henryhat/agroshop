import { useCart } from "../context/CartContext";

const categoryColors = {
  Agrochemical: "bg-green-100 text-green-800",
  "Harvest Sacks": "bg-yellow-100 text-yellow-800",
  Equipment: "bg-orange-100 text-orange-800",
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  if (!product) {
    console.log("ProductCard received undefined product!");
    return null;
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Product Image */}
      <div className="overflow-hidden h-48">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category badge */}
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full w-fit mb-2 ${categoryColors[product.category]}`}
        >
          {product.category}
        </span>

        {/* Name */}
        <h3 className="text-[#1C1A14] font-semibold text-base mb-1">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-sm mb-4 flex-1">
          {product.description}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-[#2D6A4F] font-bold text-lg">
            ₦{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-[#2D6A4F] text-white text-sm px-4 py-2 rounded-full hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
