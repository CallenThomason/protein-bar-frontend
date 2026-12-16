"use client"
import { getBars } from "@/dataservices/dataservices";
import { Bar } from "@/types/bar"
import { useEffect, useState } from "react"
import BarCard from "./BarCard";


const BarList = () => {
    const [bars, setBars] = useState<Bar[]>([]); 
     const [message, setMessage] = useState<string>("Loading Reviews");
    const loadBars = async(): Promise<void> => {
        try{
            const data = await getBars(); 
            setBars(data); 
            setMessage("")
        }catch(error){
            console.error(error); 
        }
    }
    useEffect(() => {
        loadBars(); 
    }, []);
  return (
   <ul className="grid grid-cols-4 gap-4">
    {
        bars.map((bar, index) => (
            <BarCard  key={index} name={bar.name} brand={bar.brand} calories={bar.calories} protein={bar.protein} hasTried={bar.hasTried} review={bar.review} rating={bar.rating}/>
        ))
    }
   </ul>
  )
}



export default BarList
