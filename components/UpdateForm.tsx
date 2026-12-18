"use client";
import React, { FormEvent, useEffect, useState } from 'react'
import { Field, FieldLabel } from './ui/field'
import { Button } from './ui/button'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { getBarById, updateBar } from '@/dataservices/dataservices';
import { useRouter } from 'next/navigation';
import { Bar } from '@/types/bar';

interface UpdateFormProps {
   id: number;
    name: string;
    brand: string;
    calories: number;
    protein: number;
    hasTried: boolean;
    review: string;
    rating: number;
}
const UpdateForm = ({ id, name, brand, calories, protein, hasTried, review, rating}: UpdateFormProps) => {
 
    
  


  const router = useRouter();
    
  
    const [addName, setName] = useState<string>(name);
    const [addBrand, setBrand] = useState<string>(brand);
    const [addCalories, setCalories] = useState<number>(calories);
    const [addProtien, setProtien] = useState<number>(protein);
    const [addReview, setReview] = useState<string>(review)
    const [addRating, setRating] = useState<number>(rating);
    const [check, setCheck] = useState<boolean>(hasTried);
    const [message, setMessage] = useState<string>("");

    const handleCheck = (): void => {
        if (check) { //decides if the value should be true or false
            setCheck(false);

        }
        else {
            setCheck(true);
        }
    }
     const handleNumber = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setCalories(Number(value)); //ensures the number is greater than one then sets it.
        }
    }
     const handleNumberProtien = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setProtien(Number(value)); //ensures the number is greater than one then sets it.
        }
    }
    const handleNumberRating = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setRating(Number(value)); //ensures the number is greater than one then sets it.
        }
    }
      const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
            event.preventDefault(); //keeps page from reloading
            const barToSend: Bar = { //creates a new bar variable that holds all the information the user input in one place
                id: id,
                name: addName,
                brand: addBrand,
                calories: Number(addCalories), //each one turns the string to a number value
                protein: Number(addProtien),
                hasTried: check,
                review: addReview,
                rating: Number(addRating),
            }
    
           //sets all the information back to blank
           await updateBar(barToSend);
           
            setMessage("Review Updated");
            router.push("/"); //pushes the user back to the home screen
    
        }

    return (
        <div>
            <form className="rounded-sm shadow-lg border border-slate-500 p-4 w-100 mx-auto bg-white " onSubmit={(event) => handleSubmit(event)}>
                <div className="flex flex-col gap-3 ">
                    <Input
                        id="nameInput"
                        required
                        value={addName}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter the flavor"
                        className=" border border-slate-500 bg-slate-50"
                    />
                    <Input

                        required
                        value={addBrand}
                        onChange={(event) => setBrand(event.target.value)}
                        placeholder="Enter the brand"
                        className=" border border-slate-500 bg-slate-50"
                    />
                    <Input
                        required
                        value={addCalories}
                        type="number"
                        min="1"
                        onChange={handleNumber}
                        placeholder="Enter the calorie amount"
                        className=" border border-slate-500 bg-slate-50"
                    />
                    <Input
                        required
                        value={addProtien}
                        type="number"
                        min="1"
                        onChange={handleNumberProtien}
                        placeholder="Enter the protein amount"
                        className="bg-slate-50 border border-slate-500"
                    />
                    <Input
                        required
                        value={addRating}
                        type="number"
                        min="1"
                        max="10"
                        onChange={handleNumberRating}
                        placeholder="Leave your rating out of 10"
                        className="bg-slate-50 border border-slate-500"
                    />
                    <Textarea
                        id="message"
                        aria-invalid={false}
                        required
                        value={addReview}
                        onChange={(event) => setReview(event.target.value)}
                        placeholder="Write your review"
                        className="bg-slate-50 border border-slate-500 h-25 flex flex-wrap"
                    />

                    {/* <Input
                        required
                        value={addReview}
                        onChange={(event) => setReview(event.target.value)}
                        placeholder="Write your review"
                        className="bg-white border border-slate-500 h-25 flex flex-wrap"
                    /> */}

                    <Field className="flex max-w-sm">
                        <FieldLabel htmlFor="inline-start-input">Have You Tried it?</FieldLabel>
                        <label className="flex items-start">
                            <Checkbox

                                checked={check}
                                onCheckedChange={handleCheck}
                                className=" bg-slate-50 border border-slate-500"
                            />


                            {/* <Input
                                className="w-25 rounded-lg!"
                                type="checkbox"
                                checked={check}
                                onChange={(event) => setCheck(event.target.checked)}

                            /> */}
                        </label>
                    </Field>
                    <Button className="w-fit mx-auto" type="submit" >Submit</Button>
                </div>


            </form>
            <p className="flex justify-center text-slate-400 italic py-2">{message}</p>
        </div>
    );

}

export default UpdateForm
