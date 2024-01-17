import Link from "next/link";

export default function Category() {
  return (
    <>
      <h1 className="text-lime-500 text-center text-5xl">Category</h1>
      <Link href="/" className="text-black">
        Home
      </Link>
    </>
  );
}
