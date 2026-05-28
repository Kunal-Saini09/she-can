import Form from '@/components/Form'
import About from '@/components/About'
import React from 'react'

const Home = () => {
  return (
    <div className='grid grid-cols-1 xl:grid-cols-2 gap-1 m-auto p-2 items-center justify-center h-screen bg-linear-to-b from-gray-700 via-gray-500 to-white'>
      <div className='text-center xl:col-span-1 m-1 ml-2 pl-2  font-bold'>
        <About />
      </div>
      <div className='text-center xl:col-span-1 m-1 '>
        <Form />
      </div>
    </div>

  )
}

export default Home
