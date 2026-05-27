import Form from '@/components/Form'
import About from '@/components/About'
import React from 'react'

const Home = () => {
  return (
    <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 m-auto p-4 items-center justify-center h-screen bg-gray-100'>
      <div className='text-center xl:col-span-1 m-2 p-2 font-bold'>
        <About />
      </div>
      <div className='text-center xl:col-span-1 m-2 p-2'>
        <Form />
      </div>
    </div>

  )
}

export default Home
