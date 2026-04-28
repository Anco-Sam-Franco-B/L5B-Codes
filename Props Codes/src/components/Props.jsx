import React from 'react'

function Props(props) {
  return (
    <div>
      <h1 className='text-3xl font-bold mb-3'>Learn Props</h1>
      <hr />
      <h1 className='font-bold'>List of Person Data</h1>
    <div className='w-full p-3 flex gap-2 flex-wrap'>
        {
            props.data.map((values, index)=>(
                <div key={index} className='w-[180px] border-2 p-2 rounded-md'>
                    <h1>First Name: {values.fname}</h1>
                    <h2>Age: {values.age}</h2>
                </div>
            ))
        }
    </div>
    </div>
  )
}

export default Props
