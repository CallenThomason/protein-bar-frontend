"use client";

import { useState } from "react";
import { Input } from "./ui/input"
import { Bar } from "@/types/bar"
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { createBar } from "@/dataservices/dataservices";




const ReviewForm = () => {
    const[addName, setName] = useState<string>(""); 
    const[addBrand, setBrand] = useState<string>(""); 
    const[addCalories, setCalories] = useState<string>(""); 
    const[addProtien, setProtien] = useState<string>("");
    const[addReview, setReview] = useState<string>("")
    const[addRating, setRating] = useState<string>(""); 
    
    
    const [check, setCheck] = useState<boolean>(false);
    

    const handleSubmit = (event): void => {
        event.preventDefault();
        const barToSend: Bar = {
            id:0,
            name: addName, 
            brand: addBrand, 
            calories: Number(addCalories),
            protein:Number(addProtien),
            hasTried: check,
            review: addReview, 
            rating:Number(addRating),
        }
        console.log("Sending:", barToSend);
        createBar(barToSend); 
    }
    const handleNumber = (event) => {
        const value = event.target.value; 
        if(value && Number(value) >= 1){
            
            setCalories(value);
        }
    }
    const handleNumberProtien = (event) => {
        const value = event.target.value; 
        if(value && Number(value) >= 1){
            
            setProtien(value);
        }
    }
     const handleNumberRating = (event) => {
        const value = event.target.value; 
        if(value && Number(value) >= 1){
            
            setRating(value);
        }
    }

    return (

        <form className="border border-slate-400 p-4 w-100 mx-auto rounded-lg ">
            <div className="flex flex-col gap-3">
                <Input
                    id="nameInput"
                    required
                    value={addName}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter the flavor"
                />
                <Input
                
                    required
                    value={addBrand}
                    onChange={(event) => setBrand(event.target.value)}
                    placeholder="Enter the brand"
                />
                <Input
                    required
                    value={addCalories}
                    type="number"
                    min="1"
                    onChange={handleNumber}
                    placeholder="Enter the calorie amount"
                />
                <Input
                    required
                    value={addProtien}
                    type="number"
                    min="1"
                    onChange={handleNumberProtien}
                    placeholder="Enter the protein amount"
                />

                <Input
                    required
                    value={addReview}
                     onChange={(event) => setReview(event.target.value)}
                    placeholder="Write your review"
                />
                <Input
                    required
                    value={addRating}
                    type="number"
                    min="1"
                    max="10"
                    onChange={handleNumberRating}
                    placeholder="Leave your rating out of 10"
                />
                <Field className="flexmax-w-sm">
                    <FieldLabel htmlFor="inline-start-input">Have You Tried it?</FieldLabel>
                    <label className="flex items-center">
                        <Input
                            type="checkbox"
                            checked={check}
                            onChange={(event) => setCheck(event.target.checked)}

                        />
                    </label>
                </Field>
                <Button className="w-fit mx-auto" type="submit" onClick={(event) => handleSubmit(event)}>Submit</Button>
            </div>

        </form>
    )
}


export default ReviewForm
