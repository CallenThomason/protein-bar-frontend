import BarList from "@/components/BarList";
import { getBars } from "@/dataservices/dataservices";
import Image from "next/image";

export default async function Home() {
  
  //Fetches the data and send it down to the levels we need
  const bars = await getBars();
  
  return (
   <main>
    <h1 className="flex justify-center p-4 font-bold text-3xl">Cal's Protein Bar Reviews</h1>
    {/* Puts the list of bar reviews onto the page */}
    <BarList bars={bars} />
   </main>
  );
}
