import BarList from "@/components/BarList";
import Image from "next/image";

export default function Home() {
  return (
   <main>
    <h1 className="flex justify-center p-4 font-bold text-3xl">Cal's Protein Bar Reviews</h1>
    <BarList />
   </main>
  );
}
