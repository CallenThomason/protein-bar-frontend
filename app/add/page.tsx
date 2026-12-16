import ReviewForm from '@/components/ReviewForm'
import React from 'react'

const AddPage = () => {
  return (
    <main>
       <h1 className="flex justify-center p-4 font-bold text-3xl">Submit a Review</h1>
       <ReviewForm />
    </main>
  )
}

export default AddPage
