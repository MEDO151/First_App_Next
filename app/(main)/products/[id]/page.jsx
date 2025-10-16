// import { useParams } from "next/navigation";
// import React, { useEffect, useState } from "react";
// import { Image } from "next/image";

async function getOneproduct(id) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  return res.json();
}

async function getAllProducts() {
  const res = await fetch(`https://fakestoreapi.com/products/`);
  return res.json();
}

export async function generateStaticParams() {
  const products = await getAllProducts();
  const ids = products.map(el=>(
    {id:el.id.toString()}
  ))
  return ids
}

export default async function ProductDetails({params}) {
  const { id } = await params
  const product = await getOneproduct(id)

  // const { id } = useParams();
  // const [product, setProdect] = useState({});

  // const getProduct = async function () {
  //   const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  //   const data = await res.json();
  //   setProdect(data);
  // };

  // useEffect(() => {
  //   getProduct();
  // }, []);

  return (
    <div className=" container py-20">
      <div className="grid grid-cols-2 gap-20">
        <img className="w-full" src={product.image} alt="" />
        <div className="flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            <h4 className="font-bold text-[26px]">{product.title}</h4>
            <p className="text-gray-700">{product.description}</p>
          </div>
          <p className="text-green-600">{product.price}$</p>
        </div>
      </div>
    </div>
  );
}
