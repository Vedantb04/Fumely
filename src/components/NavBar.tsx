import React from 'react'

export const NavBar = () => {
  return (
   <header>
        <div className="navbar fixed top-0 left-0 z-50 w-full bg-black text-white ">
            <div className="flex items-center justify-between p-2 md:p-4">
                <button className="p-2 ">Menu</button>

                <div className="absolute left-1/2 -translate-x-0.5 transform ">
                    <img src="/logo.svg" alt="Cote Royal Paris" width={180} height={30} className='w-32 m:w-44' />
                </div>

                <div className="flex ">Icons</div>
            </div>
        </div>
   </header>
  )
}

