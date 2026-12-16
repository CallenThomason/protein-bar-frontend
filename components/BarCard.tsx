import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface BarCardProps{
    name: string; 
    brand: string; 
    calories: number; 
    protein: number; 
    hasTried: boolean; 
    review: string; 
    rating: number; 
}


const BarCard = ({name, brand, calories, protein, hasTried, review, rating}: BarCardProps) => {
  return (
    <div>
        {
            <Card className="py-2">
               <CardHeader>
                <CardTitle>
                    <h2 className="font-semibold text-xl">{name} by {brand}</h2>
                </CardTitle>
                </CardHeader> 
                <CardContent>
                    <div className="flex font-medium text-lg gap-4 pb-2">
                    <p>{calories} Calories</p>
                    <p>{protein} grams of Protein</p>
                    </div>
                    <p>{review}</p>
                    <p className="font-bold">{rating}/10</p>
                    <Button variant="secondary">Toggle</Button>
                    <Button variant="destructive">Delete</Button>
                </CardContent>
            </Card>
        }
    </div>
  )
}

export default BarCard
