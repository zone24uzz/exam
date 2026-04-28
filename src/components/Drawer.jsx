import React from 'react'
import { FaArrowLeft, FaArrowRight, FaGithub, FaTelegram } from "react-icons/fa";
import { TbReload } from "react-icons/tb";
import kamaron from "../assets/kama.jpg"
import call from "../assets/Call.png"
import pochta from "../assets/Pochta.png"
import telegram from "../assets/Telegram.png"
import github from "../assets/GitHub.png"
import { TbWorldWww } from "react-icons/tb";
import { FaFigma } from "react-icons/fa";
import { SiJrgroup } from "react-icons/si";
import { FaReact } from "react-icons/fa";

const Drawer = ({ isOpen }) => {
    return (
        <div className={`bg-[#1B1B1B] h-full transition-all duration-300 ease-in-out overflow-hidden ${
            isOpen ? 'w-[400px]' : 'w-0'
        }`}>
            {/* Обертка для контента с фиксированной шириной, чтобы текст не прыгал */}
            <div className='w-[400px]'>
                <div className='container px-[20px] mx-auto py-[3px]'>
                    <div className='flex items-center gap-[16px]'>
                        <h1 className='font-bold text-[20px] cursor-pointer text-white'><FaArrowLeft /></h1>
                        <h1 className='font-bold text-[20px] cursor-pointer text-white'><FaArrowRight /></h1>
                        <h1 className='font-bold text-[20px] cursor-pointer text-white'><TbReload /></h1>
                    </div>

                    <div>
                        <img className='w-[259px] mt-[14px] mb-[10px] rounded-2xl' src={kamaron} alt="" />
                        <h1 className='text-[18px] text-white mb-[20px]'>Xidoyatov K.</h1>
                        
                        <div className='flex flex-wrap gap-[10px] mb-[20px]'>
                            <div className='bg-[#313131] text-white p-[8px] rounded-[8px] flex items-center gap-[5px] cursor-pointer'><TbWorldWww />Veb Dasturchi</div>
                            <div className='bg-[#313131] text-white p-[8px] rounded-[8px] flex items-center gap-[5px] cursor-pointer'><FaFigma />Dizayner</div>
                            <div className='bg-[#313131] text-white p-[8px] rounded-[8px] flex items-center gap-[5px] cursor-pointer'><SiJrgroup />Junior</div>
                             <div className='bg-[#313131] text-white p-[8px] rounded-[8px] flex items-center gap-[5px] cursor-pointer'><FaReact />React</div>
                        </div>

                        <div className='text-white flex flex-col gap-[10px]'>
                            <div className='flex gap-[10px]'>
                                <img src={pochta} alt="" />
                                <div>
                                    <h1>GMail</h1>
                                    <h1 className='text-[#9E9E9E]'>xidoyatovkomron@gmail.com</h1>
                                </div>
                            </div>
                            
                            <div className='flex gap-[10px] items-center'>
                                <img src={telegram} alt="" />
                                <div>
                                    <h1>Telegram</h1>
                                    <h1 className='text-[#9E9E9E]'>@xidoyatov_k</h1>
                                </div>
                            </div>

                            {/* <div className='flex gap-[10px] items-center'>
                                <img src={call} alt="" />
                                <div>
                                    <h1>Phone</h1>
                                    <h1 className='text-[#9E9E9E]'>+998 90 123 45 67</h1>
                                </div>
                            </div> */}

                            <div className='flex gap-[10px] items-center'>
                                <img src={github} alt="" />
                                <div>
                                    <h1>Github</h1>
                                    <h1 className='text-[#9E9E9E]'>github.com/xidoyatov_k</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Drawer