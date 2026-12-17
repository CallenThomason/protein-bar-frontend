import { deleteBar } from "@/dataservices/dataservices";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface BarCardProps {
    id: number;
    name: string;
    brand: string;
    calories: number;
    protein: number;
    hasTried: boolean;
    review: string;
    rating: number;
    deleteItem: (id: number) => void;
    toggleItem: (id: number) => void;
}


const BarCard = ({ id, name, brand, calories, protein, hasTried, review, rating, deleteItem, toggleItem }: BarCardProps) => {


    return (
        <div>
            {
                <Card className={hasTried ? "py-2 mx-3 h-60 justify-center bg-blue-100" : " mx-3 py-2 h-60 justify-center bg-red-100 "}>
                    <CardHeader>
                        <CardTitle>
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
                        <p className="font-bold">{rating}/10</p>
                        <Button variant="secondary" onClick={() => toggleItem(id)}>Tried it?</Button>
                        <Button variant="destructive" onClick={() => deleteItem(id)}>Delete</Button>
                    </CardContent>
                </Card>
            }
        </div>
    )
}

export default BarCard
