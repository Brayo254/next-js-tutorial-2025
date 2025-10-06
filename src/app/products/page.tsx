import Link from "next/link";
import React from "react";

const Products = () => {
  const productId = 100
  return (
    <>
      <div>Product List</div>
      <li>
        <Link href="/products/1">Product 1</Link>
      </li>
      <li>
        <Link href="/products/2">Product 2</Link>
      </li>
      <li>
        <Link href="/products/3" replace>Product 3</Link>
      </li>
      <li>
        <Link href={`/products/${productId}`}>Product { productId}</Link>
      </li>
      <Link href="/">Home</Link>
    </>
  );
};

export default Products;
