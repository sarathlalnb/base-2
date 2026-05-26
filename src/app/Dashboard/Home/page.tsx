"use client";
import { promises } from "dns";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [data, setData] = useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    let apiData = await fetch("https://dummyjson.com/products");
    let result = await apiData.json();
    setData(result.products);
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      {data?.map((eachData: any, index: number) => (
        <div key={index} className=" border-2 ">
          <img src={eachData.thumbnail} alt="" />
          <h1 className="text-center text-2xl">{eachData.title}</h1>
          <Link href={`/Dashboard/Home/${eachData.id}`}>View more</Link>
        </div>
      ))}
    </div>
  );
}
