import Link from "next/link";
import React from "react";

export default async function AllProducts() {
  const products = await fetch("https://fakestoreapi.com/products",{
    next : {revalidate : 10}
  })
  const res = await products.json();
  return (
    <div className="container grid grid-cols-4 gap-3 py-20">
      {res.map((el) => (
        <div key={el.id} className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm ">
          <a className="flex justify-center" href="#">
            <img
              className="rounded-t-lg h-50"
              src={el.image}
              alt=""
            />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 ">
                {el.title.slice(0,15)}...
              </h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 ">
              {el.description.slice(0,80)}....
            </p>
            <Link
              href={`/products/${el.id}`}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300"
            >
              Read more
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}