"use client";

import { FormEvent, useState } from "react";
import { Input } from "./ui/input"
import { Bar } from "@/types/bar"
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { createBar } from "@/dataservices/dataservices";
import { useRouter } from "next/navigation";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";




const ReviewForm = () => {
    const [addName, setName] = useState<string>("");
    const [addBrand, setBrand] = useState<string>("");
    const [addCalories, setCalories] = useState<string>("");
    const [addProtien, setProtien] = useState<string>("");
    const [addReview, setReview] = useState<string>("")
    const [addRating, setRating] = useState<string>("");
    const [message, setMessage] = useState<string>("");


    const [check, setCheck] = useState<boolean>(false);
    const router = useRouter();

    const handleCheck = (): void => {
        if (check) {
            setCheck(false);

        }
        else {
            setCheck(true);
        }
    }
    const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();
        const barToSend: Bar = {
            id: 0,
            name: addName,
            brand: addBrand,
            calories: Number(addCalories),
            protein: Number(addProtien),
            hasTried: check,
            review: addReview,
            rating: Number(addRating),
        }
        // if (barToSend.name === "" || barToSend.name === "" || barToSend.name === "") {
        //     setMessage("Every Field Must Be Answered");
        //     return;
        // }
        // if (barToSend.rating > 10 || barToSend.rating < 1) {
        //     setMessage("Rating must be greater than zero and less than 10");
        //     return;
        // }
        // if (barToSend.calories < 1) {
        //     setMessage("Calories must be greater than 0");
        //     return;
        // }
        // if (barToSend.protein < 1) {
        //     setMessage("Protein must be greater than 0");
        //     return;
        // }

        console.log("Sending:", barToSend);
        createBar(barToSend);
        setName("");
        setBrand("");
        setCalories("");
        setProtien("");
        setCheck(false);
        setReview("");
        setRating("");
        setMessage("Review Uploaded");
        router.push("/")

    }
    const handleNumber = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setCalories(value);
        }
    }
    const handleNumberProtien = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setProtien(value);
        }
    }
    const handleNumberRating = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value && Number(value) >= 1) {

            setRating(value);
        }
    }

    return (
        <div>
            <form className="border border-slate-500 p-4 w-100 mx-auto rounded-lg bg-slate-200 " onSubmit={(event) => handleSubmit(event)}>
                <div className="flex flex-col gap-3">
                    <Input
                        id="nameInput"
                        required
                        value={addName}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Enter the flavor"
                        className="bg-white border border-slate-500"
                    />
                    <Input

                        required
                        value={addBrand}
                        onChange={(event) => setBrand(event.target.value)}
                        placeholder="Enter the brand"
                        className="bg-white border border-slate-500"
                    />
                    <Input
                        required
                        value={addCalories}
                        type="number"
                        min="1"
                        onChange={handleNumber}
                        placeholder="Enter the calorie amount"
                        className="bg-white border border-slate-500"
                    />
                    <Input
                        required
                        value={addProtien}
                        type="number"
                        min="1"
                        onChange={handleNumberProtien}
                        placeholder="Enter the protein amount"
                        className="bg-white border border-slate-500"
                    />
                    <Input
                        required
                        value={addRating}
                        type="number"
                        min="1"
                        max="10"
                        onChange={handleNumberRating}
                        placeholder="Leave your rating out of 10"
                        className="bg-white border border-slate-500"
                    />
                    <Textarea
                        id="message"
                        aria-invalid={false}
                         required
                        value={addReview}
                        onChange={(event) => setReview(event.target.value)}
                        placeholder="Write your review"
                        className="bg-white border border-slate-500 h-25 flex flex-wrap"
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
                                className="rounded-full bg-white border border-slate-500"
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
    )
}


export default ReviewForm
