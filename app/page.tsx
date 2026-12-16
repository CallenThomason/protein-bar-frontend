import BarList from "@/components/BarList";
import { getBars } from "@/dataservices/dataservices";
import Image from "next/image";

export default async function Home() {
  
  
  const bars = await getBars();
  
  return (
   <main>
    <h1 className="flex justify-center p-4 font-bold text-3xl">Cal's Protein Bar Reviews</h1>
    <BarList bars={bars} />
   </main>
  );
}
