import React, { useState } from 'react'
import marsm from "../projects/mars-market.png"
import fitness from "../projects/true-fitness.png"
import elias from "../projects/elias.png"
import foodi from "../projects/foodi.png"
import yt from "../projects/view-tube.png"

const Projects = () => {

    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState("")

    const projects = [
        {
            id: 1,
            img: marsm,
            title: "Mars Market",
            discription: "Mars Market — концептуальная площадка для продажи смартфонов.",
            tech: ["HTML", "ReactJS", "JS", "TailwindCSS"],
            link: "https://mars-market-ashen.vercel.app/"
        },
        {
            id: 2,
            img: fitness,
            title: "True Fitness",
            discription: "Веб-приложение для фитнес-клуба.",
            tech: ["ReactJS", "TailwindCSS"],
            link: "https://git-hub-command-2694.vercel.app/"
        },
        {
            id: 3,
            img: elias,
            title: "Elias Project",
            discription: "Интерфейс управления данными.",
            tech: ["ReactJS", "JS", "TailwindCSS"],
            link: "https://komton-neon.vercel.app/"
        },
        {
            id: 4,
            img: foodi,
            title: "Foodi",
            discription: "Сервис заказа еды.",
            tech: ["ReactJS", "JS", "TailwindCSS"],
            link: "https://foodi-lemon-one.vercel.app/"
        },
        {
            id: 5,
            img: yt,
            title: "View Tube",
            discription: "Сервис просмотра видео.",
            tech: ["ReactJS", "JS", "TailwindCSS"],
            link: "https://you-tube-lime.vercel.app/"
        },
    ]

    const filteredProjects = projects.filter(item => {
        const matchSearch = item.title.toLowerCase().includes(search.toLowerCase())
        const matchFilter = filter ? item.tech.includes(filter) : true
        return matchSearch && matchFilter


        const goToLink = window.location.href = projects.link
    })

    return (
        <div className='min-h-screen px-6 py-8 bg-black text-white'>

            <h1 className='text-3xl font-bold'>Loyihalar</h1>
            <div className='h-[4px] w-[120px] bg-green-500 rounded mt-2 mb-6'></div>

            <div className='flex flex-wrap gap-4 mb-8'>

                <select
                    onChange={(e) => setFilter(e.target.value)}
                    className='bg-[#1B1B1B] p-2 rounded'
                >
                    <option value="">Barchasi</option>
                    <option value="ReactJS">ReactJS</option>
                    <option value="TailwindCSS">TailwindCSS</option>
                    <option value="JS">JS</option>
                    <option value="HTML">HTML</option>
                </select>

                <input
                    type="text"
                    placeholder='Search...'
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='bg-[#1B1B1B] p-2 rounded outline-none'
                />
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>

                {filteredProjects.map(item => (
                    <div
                        key={item.id}
                        onClick={() => window.open(item.link, "_blank")}
                        className='cursor-pointer bg-[#111] rounded-xl overflow-hidden shadow-lg hover:scale-105 transition'
                    >
                        <img
                            src={item.img}
                            alt={item.title}
                            className='w-full h-[180px] object-cover'
                        />

                        <div className='p-4'>
                            <h2 className='text-xl font-semibold mb-2'>
                                {item.title}
                            </h2>

                            <p className='text-gray-400 text-sm mb-3'>
                                {item.discription}
                            </p>

                            <div className='flex flex-wrap gap-2'>
                                {item.tech.map((tech, index) => (
                                    <span
                                        key={index}
                                        className='text-xs bg-green-600 px-2 py-1 rounded'
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}

            </div>

        </div>
    )
}

export default Projects