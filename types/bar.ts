//the shape of my Bar reviews. It is the same as the Model in the back end
export interface Bar{
    id: number; 
    name: string; 
    brand: string; 
    calories: number; 
    protein: number; 
    hasTried: boolean; 
    review: string; 
    rating: number; 
}

// export interface UpdateBar{
//      name: string; 
//     brand: string; 
//     calories: number; 
//     protein: number; 
//     hasTried: boolean; 
//     review: string; 
//     rating: number; 
// }