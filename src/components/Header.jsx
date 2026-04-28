// src/components/Header.jsx
import React from 'react'
import BurgerImg from "../../public/hamburger-menu.svg"
import { NavLink } from 'react-router-dom';
import { FaGithub } from "react-icons/fa";

const Header = ({ toggleDrawer }) => { // Принимаем функцию
  return (
    <div className='bg-[#1B1B1B]'>
      <nav className='py-[10px] px-[14px] flex justify-between items-center'>
        <div className='flex items-center gap-[14px]'>
          {/* Вешаем клик на кнопку */}
          <button onClick={toggleDrawer}>
            <img className='w-[32px] h-[32px] cursor-pointer' src={BurgerImg} alt="menu" />
          </button>
          <h1 className='text-white text-[22px] font-bold'>XIDOYATOV.<span className='text-[#39965F]'>UZ</span></h1>
        </div>
        <div>
          <ul className='flex items-center justify-center gap-[24px] text-white text-[16px]'>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/projects">Projects</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <FaGithub className='cursor-pointer text-xl' />
          </ul>
        </div>
      </nav>
    </div>
  )
}

export default Header