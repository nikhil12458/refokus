import React from 'react'

const Stripe = ({val}) => {
  return (
    <div className='w-[16.66%] px-10 py-5 border-b-[2px] border-t-[2px] border-r-[2px] border-zinc-500 flex justify-between items-center'>
      <img src={val.url} alt="" />
      <span className='font-semibold  '>{val.number}</span>
    </div>
  )
}

export default Stripe
