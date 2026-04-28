import React, { useState } from 'react'; // Оставили один импорт
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Drawer from './components/Drawer';
import Header from './components/Header'; // Не забудь импортировать Header

const App = () => {
  // 1. Создаем состояние для открытия/закрытия
  const [isOpen, setIsOpen] = useState(true);

  // 2. Функция, которую мы передадим в Header
  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  return (
    <BrowserRouter>
      {/* Контейнер на весь экран */}
      <div className='flex flex-col h-screen w-full bg-[#0d0d0d] overflow-hidden'>

        {/* Header всегда сверху. Передаем функцию в него */}
        <Header toggleDrawer={toggleDrawer} />

        <div className='flex flex-1 overflow-hidden'>
          {/* Drawer слева. Передаем состояние в него */}
          <Drawer isOpen={isOpen} />

          {/* Контент меняется здесь в зависимости от пути */}
          <main className='flex-1 overflow-y-auto'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;