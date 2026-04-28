import React from 'react'
import Header from '../components/Header'
import Drawer from '../components/Drawer'
import js from "../../public/js.svg"
import html from "../../public/html-5.svg"
import css from "../../public/css.svg"
import react from "../../public/react.svg"
import tailwindcss from "../../public/tailwind.svg"
import figma from "../../public/figma.svg"
import rosk from "../../public/rosk.svg"
import swiper from "../../public/swiper-logo.svg"
import inet from "../../public/inet.svg"
import dm from "../../public/diamond.svg"
import ds from "../../public/design.svg"
import tm from "../../public/time.svg"
import web from "../assets/web.png"
import mene from "../assets/mene.png"


const About = () => {
    return (
        <div className='flex flex-col justify-start items-start min-h-[80vh] px-4 mt-[22px]'>
            <div className='mb-[64px]'>
                <h1 className='text-white text-[32px] text-start font-bold'>Men haqimda</h1>
                <div className='h-[8px] rounded-2xl bg-[#39965F] w-[112px] mt-[8px]'></div>
                <p className='text-white text-[16px] text-start mt-[22px] max-w-[912px] mb-[40px]'>Men Habibulloyev Yaxyobek veb dasturchisiman. Yoshim 18 da, Andijon viloyati Oltinko’l tumanida tug'ilganman. Qiziqarli, ko’p funksionallika ega bo’lgan va kuchli dizaynga ega bo’lgan dasturlar yaratishga qiziqaman.</p>
                <p className='text-white text-[16px] text-start max-w-[912px] mb-[32px]'>Mening vazifam veb saytni foydalanuvchilarga qulay, sayt dizayni foydalanuvchilarga jalb qiluvchi lekin ayni paytda tezkor bo'lishini taminlashdir va saytni moslashuvchan kodlar bilan yaratishdir!  Mening maqsadim veb sayt foydalanuvchilariga barcha qismlarini intuitiv va qulay bo'lishga harakat qilishga qaratilgan. Agar sizga men yaratgan loyihalarim qiziq bo’lsa Loyihalar sahifasiga tashrif buyurishingiz mumkin :)</p>

                <button className='bg-[#39965F] hover:bg-[#2e7a4d] text-white font-bold py-3 px-10 rounded-lg shadow-lg cursor-pointer hover:scale-110 transition-all ease-in duration-300'>Bog'lanish</button>
            </div>

            <div>
                <h1 className='text-white text-[32px] text-start font-bold'>Asbob-uskunalar</h1>
                <div className='h-[8px] rounded-2xl bg-[#39965F] w-[112px] mt-[8px]'></div>

                <div className='flex flex-wrap gap-[20px] mt-[22px] mb-[64px]'>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={html} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={css} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={js} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={react} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={tailwindcss} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={figma} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={rosk} alt="" />
                    </div>
                    <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                        <img src={swiper} alt="" />
                    </div>
                </div>

                <div className='mb-[64px]'>
                    <h1 className='text-white text-[32px] text-start font-bold'>Men nma qila olaman?</h1>
                    <div className='h-[8px] rounded-2xl bg-[#39965F] w-[112px] mt-[8px] mb-[24px]'></div>

                    <div className='grid grid-cols-2 gap-[20px]'>
                        <div className='bg-[#1B1B1B] py-[20px] px-[20px] flex items-center gap-[14px] rounded-2xl cursor-pointer hover:scale-105 transition-all ease-in-out duration-300'>
                            <img className='w-[64px] h-[64px]' src={inet} alt="" />
                            <div>
                                <h1 className='text-white text-[20px] text-start font-bold'>Seo</h1>
                                <p className='text-white text-[16px] text-start mt-[6px]'>Qidiruv tizimining natijalarida sayt reytingini yaxshilash</p>
                            </div>
                        </div>
                        <div className='bg-[#1B1B1B] py-[20px] px-[20px] flex items-center gap-[14px] rounded-2xl cursor-pointer hover:scale-105 transition-all ease-in-out duration-300'>
                            <img className='w-[64px] h-[64px]' src={dm} alt="" />
                            <div>
                                <h1 className='text-white text-[20px] text-start font-bold'>Sifat</h1>
                                <p className='text-white text-[16px] text-start mt-[6px]'>Yuqori darajada saytlarni sifatli ishlab chiqish</p>
                            </div>
                        </div>
                        <div className='bg-[#1B1B1B] py-[20px] px-[20px] flex items-center gap-[14px] rounded-2xl cursor-pointer hover:scale-105 transition-all ease-in-out duration-300'>
                            <img className='w-[64px] h-[64px]' src={ds} alt="" />
                            <div>
                                <h1 className='text-white text-[20px] text-start font-bold'>Dizayn</h1>
                                <p className='text-white text-[16px] text-start mt-[6px]'>Kuchli dizayn va kichik detallargacha e’tibor berish </p>
                            </div>
                        </div>
                        <div className='bg-[#1B1B1B] py-[20px] px-[20px] flex items-center gap-[14px] rounded-2xl cursor-pointer hover:scale-105 transition-all ease-in-out duration-300'>
                            <img className='w-[64px] h-[64px]' src={tm} alt="" />
                            <div>
                                <h1 className='text-white text-[20px] text-start font-bold'>Tezkorlik</h1>
                                <p className='text-white text-[16px] text-start mt-[6px]'>Qisqa muddat ichida tezkor sayt ishlab chiqish</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mb-[50px]'>
                    <h1 className='text-white text-[32px] text-start font-bold'>Mijozlar</h1>
                    <div className='h-[8px] rounded-2xl bg-[#39965F] w-[112px] mt-[8px] mb-[24px]'></div>

                    <div className='grid grid-cols-4 gap-[10px]'>
                        <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                            <img className='w-[114px]' src={web} alt="" />
                        </div>

                        <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                            <img className='w-[114px]' src={mene} alt="" />
                        </div>

                        <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                            {/* <img className='w-[114px]' src={} alt="" /> */}
                        </div>

                        <div className='bg-[#1B1B1B] py-[30px] px-[75px] rounded-2xl hover:scale-110 transition-all duration-300 ease-in-out cursor-pointer'>
                            {/* <img className='w-[114px]' src={} alt="" /> */}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About