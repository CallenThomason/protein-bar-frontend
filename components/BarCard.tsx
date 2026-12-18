import { deleteBar } from "@/dataservices/dataservices";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
//The information this component can take in
interface BarCardProps {
    id: number;
    name: string;
    brand: string;
    calories: number;
    protein: number;
    hasTried: boolean;
    review: string;
    rating: number;
    deleteItem: (id: number) => void; //Both of these allow us to call functions from another component
    toggleItem: (id: number) => void;
    handleUpdate:(id: number) => void; 
}


const BarCard = ({ id, name, brand, calories, protein, hasTried, review, rating, deleteItem, toggleItem, handleUpdate }: BarCardProps) => {

    // Format for each card
    return (
        <div>
            {
                <Card className= " rounded-sm py-2 mx-3 h-60 justify-center bg-white shadow-lg" >
                    <CardHeader>
                        <CardTitle>
                            {hasTried ? <p className="text-blue-400">Tried</p> : <p className="text-red-400">Not Tried</p>}
                            <h2 className="font-bold text-xl">{name} by {brand}</h2>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex font-medium text-lg gap-4 pb-2">
                            <div className="flex gap-2">
                                <p className="font-semibold">Calories:</p>
                                <p>{calories}</p>
                            </div>

                            <div className="flex gap-2">
                                <p className="font-semibold">Protein:</p>
                                <p>{protein} grams</p>
                            </div>
                        </div>
                        <p>{review}</p>
                        <p className="font-bold pb-2">{rating}/10</p>
                        <Button variant="secondary" onClick={() => toggleItem(id)}>Tried it?</Button>
                        <Button variant="destructive" onClick={() => deleteItem(id)}>Delete</Button>
                        <Button variant="secondary" onClick={() => handleUpdate(id)}>Update</Button>
                    </CardContent>
                </Card>
            }
        </div>
    )
}

export default BarCard
