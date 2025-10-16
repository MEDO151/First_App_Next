import AllProducts from "@/components/AllProducts";
import React, { Suspense } from "react";

export default async function Product() {
  return (
    <div>
      <h1 className="text-center text-5xl mt-20">All Products</h1>
      <Suspense fallback={"Lodding......."}>
        <AllProducts />
      </Suspense>
    </div>
  );
}

