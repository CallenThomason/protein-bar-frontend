import ReviewForm from '@/components/ReviewForm'
import React from 'react'

const AddPage = () => {
  return (
    <main>
       <h1 className="flex justify-center p-4 font-bold text-3xl">Submit a Review</h1>
      {/* This Puts the review form onto the page */}
       <ReviewForm />
    </main>
  )
}

export default AddPage
