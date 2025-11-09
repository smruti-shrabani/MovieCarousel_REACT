import { useState } from 'react'

const Buttons = (()=>
{
    const [count, Count] = useState(0);
    return(
        <>
        <div className='flex flex-col font-serif'>
            <div className='p-8 bg-linear-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-md h-20 w-40'>
                {count}
            </div>
            <button className='m-4 ' onClick={() => Count(count + 2)}>
                plus
            </button>
            <button className='m-4' onClick={() => Count(count - 1)}>
                minus
            </button>
        </div>
        </>
    )

})

export default Buttons;