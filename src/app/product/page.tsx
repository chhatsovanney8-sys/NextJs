"use client";
import { useEffect, useState } from "react";
import { productType } from "../../lib/product";
import ProductCardComponent from "../../component/product/product-card";

type productData = productType[];
// base url
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
export default function ProductPage() {
  const [products, setProduct] = useState<productData>();
  // useEffect
  useEffect(() => {
    async function getData() {
      const response = await fetch(`${BASE_URL}/api/v1/products`);
      const data = await response.json();
      setProduct(data);
    }
    getData();
  }, []);
  console.log("data : ", products);

  return (
    <div className="grid grid-cols-5 gap-5">
      {products?.map((product) => (
        <ProductCardComponent
        images={product.images}
          key={product.id}
          id={product.id}
          title={product.title}
          description={product.description}
          slug={product.slug}
        />
      ))}
    </div>
  );
}