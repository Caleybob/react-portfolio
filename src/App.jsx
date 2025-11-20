import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './App.css'
import Contact from "./components/Contact";
import MyImage from "./Images/1635170664351.jpg";
import toDo from "./Images/todo.png";
import blog from "./Images/blog.png";
import ecommerce from "./Images/ecommerce.png";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 overflow-x-hidden">
      <header className="p-4 bg-white shadow">
        <h1 className="text-3xl font-serif underline text-center">Caleybob's Portfolio</h1>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setPage("home")}>Home</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setPage("Contact")}>Contact</button>
        </div>
      </header>

      {page === "home" && (
        <main className="p-4 space-y-12">

          <section className="flex flex-col items-center text-center space-y-6">
            <img
              className="w-36 h-36 sm:w-48 sm:h-48 object-cover rounded-full shadow max-w-full"
              src={MyImage}
              alt="Portrait Photo"
            />
            <h2 className="text-2xl font-semibold">About</h2>
            <div className="max-w-xl sm:max-w-3xl text-gray-700 px-4 sm:px-0">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure 
              dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
              mollit anim id est laborum
            </div>
          </section>

          <section className="mx-auto w-full max-w-full sm:max-w-[1200px] px-4 sm:px-0">
            <h2 className="text-2xl font-semibold mb-5 text-center">Projects</h2>
            <p className="mb-4 text-center mx-30 text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure 
              dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
              mollit anim id est laborum
            </p>
            <Swiper
              className="w-full"
              modules={[Navigation, Pagination]}
              navigation
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={1}
              loop={false}
            >
                <SwiperSlide className="flex justify-center">
                <img
                  className="w-full h-90 object-contain bg-white rounded"
                  src={toDo}
                  alt="toDo Project"
                />
              </SwiperSlide>

              <SwiperSlide className="flex justify-center">
                <img
                  className="w-full h-90 object-contain bg-white rounded"
                  src={blog}
                  alt="Blog Project"
                />
              </SwiperSlide>

              <SwiperSlide className="flex justify-center">
                <img
                  className="w-full h-90 object-contain bg-white rounded"
                  src={ecommerce}
                  alt="Ecommerce Project"
                />
              </SwiperSlide>
            </Swiper>
          </section>
        </main>
      )}

      {page === "Contact" && <Contact />}

      <footer className="p-4 bg-white shadow text-center text-gray-600 mt-12">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App;
