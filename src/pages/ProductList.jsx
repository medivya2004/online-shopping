import React, { useState } from "react";
import SearchFilter from "../Components/SearchFilter";
import CategoryFilter from "../Components/CategoryFilter";
import ProductCard from "../Components/ProductCard";
import { useCart } from "../Context/CartContext";

const ProductList = () => {
  const { products } = useCart();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filterProducts = products.filter((product) => {
    const matchSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container mx-auto px-4 md:px-8 pt-8">
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <h2 className="text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4 text-white">
        Featured Gear ({filterProducts.length} Items)
      </h2>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filterProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;