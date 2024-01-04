"use client";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { data: todosData } = useQuery<any>({
    queryKey: ["todos"],
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
        res.json()
      ),
  });
  console.log("todo data:", todosData);

  return <h1>Car Rent!</h1>;
}
