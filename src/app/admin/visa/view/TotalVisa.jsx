import React from 'react'

const TotalVisa = ({totalVisa}) => {
  return (
    <div className='inline-flex border rounded-lg py-3 px-5 items-center space-x-3'>
      <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M5.756 6.342C4.344 5.56 2.733 4.93.931 4.494l.059-.35h7.407c.997.036 1.804.355 2.082 1.422l1.61 7.743v.001l.48 2.335l4.497-11.491h4.865L14.7 20.974l-4.86.005z"/></svg>
      <div className='space-y-1'>
        <h1 className='text-sm'>Total Visa</h1>
        <p className='text-lg'>{totalVisa}</p>
      </div>
    </div>
  )
}

export default TotalVisa
