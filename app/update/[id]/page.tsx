
import ReviewForm from '@/components/ReviewForm'
import UpdateForm from '@/components/UpdateForm';
import { getBarById } from '@/dataservices/dataservices';
import React from 'react'
interface UpdatePageProps{
  params: Promise<{id: number}>
}
const Page = async ({params}: UpdatePageProps) => {
  const {id} = await params; 
  const bar = await getBarById(id); 
  if(bar == null){
    return (<p>No Bar Found</p>)
  }
  console.log(bar); 

  return (
    <main>
     <h1 className="flex justify-center p-4 font-bold text-3xl">Update Review</h1>
    <UpdateForm id={bar.id} name={bar.name} brand={bar.brand} calories={bar.calories} protein={bar.protein} hasTried={bar.hasTried} review={bar.review} rating={bar.rating}></UpdateForm>
    </main>
  )
}

export default Page
