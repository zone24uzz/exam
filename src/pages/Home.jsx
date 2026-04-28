import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();
    const projects = () => {
        navigate('/projects');
    };
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Assalomu alaykum, Men <br />
                <span className="text-[#39965F]">Xidoyatov Komron</span>man
            </h1>

            <p className="text-[#9E9E9E] max-w-[600px] text-lg mb-10">
                Veb dasturchi va dizayner sifatida natijaga yo'naltirilgan ishchi.
                Veb-saytlar va veb-ilovalarni yaratish va boshqarish orqali umumiy
                mahsulot muvaffaqiyatiga erishish maqsadimdir.
            </p>

            <button onClick={projects} className="bg-[#39965F] hover:bg-[#2e7a4d] text-white font-bold py-3 px-10 rounded-lg transition-all duration-300 hover:scale-110 ease shadow-lg cursor-pointer">
                Loyihalar
            </button>
        </div>
    )
}

export default Home