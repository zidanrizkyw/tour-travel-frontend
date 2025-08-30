import React from 'react'

const CardImage = ({image, fileName, createdAt}) => {
  return (
    <div className='space-y-3'>
      <div className='rounded-lg'>
        {image}
      </div>
      <p className='font-bold'>{fileName}</p>
      <div className='flex space-x-2 text-xs text-gray-500'>
        <p>Upload: </p>
        <p>{createdAt}</p>
      </div>
    </div>
  )
}

export default CardImage
