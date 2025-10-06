"use client";
import React from "react";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();
  const productId = pathname.split("/")[2];
  const reviewId = pathname.split("/")[4];
  return (
    <>
      <h2>Custom 404 Page</h2>
      <p>
        Review {reviewId} not found for product {productId}
      </p>
    </>
  );
}
