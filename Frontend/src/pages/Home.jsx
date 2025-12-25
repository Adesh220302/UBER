import React, { useRef, useState } from 'react'
import 'remixicon/fonts/remixicon.css'
import {useGSAP} from '@gsap/react'
import LocationSerachPanel from '../componets/Frontend/src/LocationSerachPanel'

const Home = () => {
    const sumbitHandler=(e)=>{
        e.preventDefault()
    }
    const [pickup,setpickup]=useState("")
    const[destination,setdetination] =useState("")
    const [panelopen,setpanelopen]=useState(false)
    const panelref =useRef(null)
    const panelCloseRef=useRef(null)
    useGSAP(function(){
        gsap.to(panelref.current,{
            height
        })
    })
    return (
        <div className='h-screen relative overflow-hidden'>
            <img
                className='w-16 absolute left-5 top-5'
                src='https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png'
                alt='logo'
            />

            <div className='h-screen w-screen'>
                <img
                    className='h-full w-full object-cover'
                    src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ31i7QtkF8uBRTdCDtfbbM9m54NC2sk5Dlv2FWmiP_TQ&s'
                    alt='background'
                />
            </div>

            <div>
                <div className=' flex flex-col justify-end h-screen  absolute top-0 w-full'>
                    <div className='h-[30%]'>
                        <h5 ref={panelCloseRef} onClick={()=>{
                            setpanelopen(false)
                        }}
                        className=' absolute top-6 left-6'>
                            <i className="ri-arrow-down-wide-line"></i>
                        </h5>
                        <h4 className='text-2xl  font-semibold mb-2'>Find A Trip</h4>
                        <form onSubmit={(e)=>
                            sumbitHandler(e)
                        } className='flex flex-col gap-2'>
                            <div className="line absolute h-16 w-1 top-[43%] bg-black relative left-5"></div>
                            <input
                                onClick={()=>{
                                    setpanelopen(true)
                                }}
                                value={pickup}
                                onChange={(e)=
                                    setpickup(e.target.value)
                                }
                                className='bg-[#eee] px-8 py-2 text-base rounded-lg w-full mt-5 border p-2'
                                type='text'
                                placeholder='Add a pick up location'
                            />
                            <input
                            onClick={()=>{
                                    setpanelopen(true)
                                }}
                            value={destination}
                                onChange={(e)=
                                    setdetination(e.target.value)
                                }
                                className='bg-[#eee] px-8 py-2 text-base rounded-lg w-full mt-5 border p-2'
                                type='text'
                                placeholder='Enter your destination'
                            />
                        </form>
                    </div>
                    <div ref={panelref} className='h-[0%] bg-white-500 '>
                        <LocationSerachPanel></LocationSerachPanel>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Home