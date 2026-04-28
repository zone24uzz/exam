import React from 'react'
import Header from '../components/Header'
import tg from "../assets/Telegram.png"
import gm from "../assets/Pochta.png"
import call from "../assets/Call.png"

const Contact = () => {
    return (
        <div className='flex flex-col justify-start items-start min-h-[80vh] px-4 mt-[22px]'>
            <h1 className='text-3xl font-bold text-white mb-[8px]'>Bog'lanish</h1>
            <div className='h-[4px] w-[120px] bg-green-500 rounded mt-2 mb-6'></div>

            <div className='grid grid-cols-3 gap-[20px]'>
                <div className='py-[28px] px-[48px] text-center text-white flex flex-col items-center justify-center gap-[10px] bg-[#1B1B1B] rounded-2xl'>
                    <img className='w-[64px]' src={tg} alt="" />
                    <div>
                        <h1 className='text-[20px] font-bold'>TELEGRAM</h1>
                        <p className='text-gray-500 text-[16px]'>@kx11dvrnc</p>
                    </div>
                </div>
                <div className='py-[28px] px-[48px] text-center text-white flex flex-col items-center justify-center gap-[10px] bg-[#1B1B1B] rounded-2xl'>
                    <img className='w-[64px]' src={gm} alt="" />
                    <h1 className='text-[20px] font-bold'>GMAIL</h1>
                    <p className='text-gray-500 text-[16px]'>xidoyatovkomron@gmail.com</p>
                </div>
                <div className='py-[28px] px-[48px] text-center text-white flex flex-col items-center justify-center gap-[10px] bg-[#1B1B1B] rounded-2xl'>
                    <img className='w-[64px]' src={call} alt="" />
                    <h1 className='text-[20px] font-bold'>PHONE</h1>
                    <p className='text-gray-500 text-[16px]'>+998 90 999 55 26</p>
                </div>
            </div>

            <h1 className='text-3xl font-bold text-white mb-[8px] mt-[64px]'>So’rov yuborish</h1>
            <div className='h-[4px] w-[120px] bg-green-500 rounded mt-2 mb-[24px]'></div>

            <div className='bg-[#1B1B1B] py-[20px] px-[20px] rounded-[12px]'>
                <div className='grid grid-cols-2 gap-[20px]'>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-[16px] text-white font-normal'>Ismingizni kiriting*</h1>
                        <input className='w-[420px] h-[44px] text-white border border-[#FFFFFF40] rounded-xl p-[10px] outline-none' type="text" placeholder='Ismingiz' />
                    </div>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-[16px] text-white font-normal'>GMAILgizani kiriting*</h1>
                        <input className='w-[420px] h-[44px] text-white border border-[#FFFFFF40] rounded-xl p-[10px] outline-none' type="text" placeholder='GMAIL' />
                    </div>

                    <div>
                        <h1 className='text-[16px] text-white font-normal'>Izohingiz*</h1>
                        <input className='w-[955px] h-[192px] text-white border border-[#FFFFFF40] rounded-xl p-[10px] outline-none flex items-start justify-start' type="text" placeholder='Izoh' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact