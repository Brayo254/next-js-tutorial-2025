import React from "react";

export default async function productDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;
  return <h2>Details about product {productId}</h2>;
}
