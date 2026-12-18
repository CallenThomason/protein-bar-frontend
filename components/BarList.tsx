"use client"
import { deleteBar, getBarById, getBars, updateBar } from "@/dataservices/dataservices";
import { Bar } from "@/types/bar"
import { useEffect, useState } from "react"
import BarCard from "./BarCard";
import { useRouter } from "next/navigation";

interface BarListProps{
    bars: Bar[]; 
}
//Grabs the initial list from the page
const BarList = ({bars}: BarListProps) => {
   //used to set the list when it changes
   const [barList, setBars] = useState<Bar[]>(bars); 
   //handler for the delete button
       const router = useRouter();
   const deleteItem = async (id: number): Promise<void> => {
        await deleteBar(id); //sends a delete fetch then sets the list
        setList(); 
    }
    //handler for the toggle button
    const toggleItem = async(id: number): Promise<void> =>{
        const bar = await getBarById(id); //fetch to make sure the update we want to perform exists
        
       if(bar == null){ //checks if it exists
       throw new Error("No Bar found")
       }
       
       if(bar.hasTried){ //decides weather to change the boolean value to true of false
            bar.hasTried = false 
        }
        else{
            bar.hasTried = true; 
        }
        await updateBar(bar); //updates the bar with the new value
        setList();  //sets the list on screen to the updated list
        
    }
    const handleUpdate = async(id: number): Promise<void> => {
        
        router.push(`/update/${id}`); 
    }
    useEffect(() => {
        setList(); //sets the list on load in case you added one in the add review. Kind of makes sending it from the page pointless
    }, [])
   
    const setList = async () => { //sets the new list
   const response = await getBars(); 
    await setBars(response); 
   
   console.log(barList); 
   }
    
  return (
   <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {   //If the list is empty error message is displayed
        barList.length === 0 ? (<p className="flex justify-center text-slate-400 italic py-2">Bars Could not be Found</p>) : 
        //maps the list on screen
     barList.map((bar, index) => (
            <BarCard  key={index} id={bar.id} name={bar.name} brand={bar.brand} calories={bar.calories} protein={bar.protein} hasTried={bar.hasTried} review={bar.review} rating={bar.rating} deleteItem={deleteItem} toggleItem={toggleItem} handleUpdate={handleUpdate} />
        ))
    }
   </ul>
  )
}



export default BarList
