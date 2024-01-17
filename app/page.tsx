"use client";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";

export default function Home() {
  const { data: todosData } = useQuery<any>({
    queryKey: ["todos"],
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
        res.json()
      ),
  });
  console.log("todo data:", todosData);

  return (
    <>
      <h1 className="text-lime-500 text-center text-5xl">Car Rent!</h1>
      <Link href="/category" className="text-black">
        Category
      </Link>
    </>
  );
}
