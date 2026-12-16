"use client"
import { getBars } from "@/dataservices/dataservices";
import { Bar } from "@/types/bar"
import { useEffect, useState } from "react"
import BarCard from "./BarCard";

interface BarListProps{
    bars: Bar[]; 
}
const BarList = ({bars}: BarListProps) => {
   
   
   
    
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
