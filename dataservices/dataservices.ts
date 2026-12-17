import { Bar } from "@/types/bar";

const baseUrl = "https://proteinbarreviews-htdxc3hwfxfua5ej.westus3-01.azurewebsites.net/api/bar";
//fetches all the bars
export const getBars = async(): Promise<Bar[]> => {
    try{
    const response = await fetch(baseUrl); 
    if(!response.ok){
        throw new Error("Failed to get Bars"); 
    }
    const data: Bar[] = await response.json(); 

    return data; 
    }catch(error){
        console.log(error); 
        return[]; 
    }
}
//fetches a single bar by id
export const getBarById = async(id: number): Promise<Bar | null>  => {
    try{
    const response = await fetch(baseUrl+"/getbyid/"+ id); 
    if(!response.ok){
        throw new Error("Failed to Find Bar"); 
    }
    const data: Bar = await response.json(); 

    return data; 
    }catch(error){
        console.log(error); 
        return null; 
    }
}
// responsible for creating a review
export const createBar = async (newBar: Bar): Promise<Bar> => {
    const response = await fetch(baseUrl + "/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newBar)
    });
    if(!response.ok){
        throw new Error("Bar was not added");

    } 
    const data: Bar = await response.json(); 
    return data; 
}
//used for the toggle button
export const updateBar = async(updatedBar: Bar): Promise<Bar> =>{
     const response = await fetch(baseUrl + "/update/" + updatedBar.id,  {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedBar)
    });
    if(!response.ok){
        throw new Error("Bar was not updated");

    } 
    const data: Bar = await response.json(); 
    return data; 
}
//used for the delete button
export const deleteBar = async(id: number): Promise<void> =>{
     const response = await fetch(baseUrl + "/delete/" + id,  {
        method: "DELETE"
    });
    if(!response.ok){
        throw new Error("Bar was not deleted");

    } 
    
}