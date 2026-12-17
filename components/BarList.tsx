"use client"
import { deleteBar, getBarById, getBars, updateBar } from "@/dataservices/dataservices";
import { Bar } from "@/types/bar"
import { useEffect, useState } from "react"
import BarCard from "./BarCard";

interface BarListProps{
    bars: Bar[]; 
}
const BarList = ({bars}: BarListProps) => {
   
   const [barList, setBars] = useState<Bar[]>(bars); 
   const deleteItem = async (id: number): Promise<void> => {
        await deleteBar(id); 
        setList(); 
    }

    const toggleItem = async(id: number): Promise<void> =>{
        console.log("working" + id); 
        const bar = await getBarById(id); 
        
       if(bar == null){
       throw new Error("No Bar found")
       }
       
       if(bar.hasTried){
            bar.hasTried = false
        }
        else{
            bar.hasTried = true; 
        }
        await updateBar(bar); 
        setList(); 
        
    }
    useEffect(() => {
        setList(); 
    }, [])
   
    const setList = async () => {
   const response = await getBars(); 
    await setBars(response); 
   
   console.log(barList); 
   }
    
  return (
   <ul className="grid grid-cols-3 gap-4">
    {
        barList.length === 0 ? (<p className="flex justify-center text-slate-400 italic py-2">Bars Could not be Found</p>) : 
        
     barList.map((bar, index) => (
            <BarCard  key={index} id={bar.id} name={bar.name} brand={bar.brand} calories={bar.calories} protein={bar.protein} hasTried={bar.hasTried} review={bar.review} rating={bar.rating} deleteItem={deleteItem} toggleItem={toggleItem} />
        ))
    }
   </ul>
  )
}



export default BarList
