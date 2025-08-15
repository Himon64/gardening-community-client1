import React, { useEffect } from "react";
import { BsCupHot } from "react-icons/bs";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 2900,
      once: true,
    });
  }, []);

  return (
    <div>
      <div className="carousel w-full">
        <div id="slide1" className="carousel-item relative w-full">

          <img
            data-aos="zoom-out"
            data-aos-delay="500"
            src="https://i.postimg.cc/NGJ1whJZ/image-3.webp"
            className="w-full relative h-[500px] md:h-[800px] object-cover "
          />

          <div className="absolute inset-0 bg-black/40"></div>
          <div
            data-aos="slide-down"
            className="absolute text-white px-5 md:px-0 md:left-28 lg:left-80 top-[70px] md:top-[200px]"
          >
            <h3 className=" text-4xl md:text-6xl">
              <Typewriter
                cursor
                cursorBlinking
                delaySpeed={2000}
                deleteSpeed={40}
                loop={0}
                typeSpeed={90}
                words={[
                  "Hello Community",
                  "Welcome to",
                  "Gardening Community",
                  "Community",
                ]}
              />
            </h3>
            <p className="py-4 text-[18px] md:text-2xl">
              Whether it’s greening a local area, starting a food <br /> growing
              project or conserving an area for wildlife <br /> – community 
              gardening can have a huge impact <br /> for both people and places
            </p>
            <Link>
              <button className="btn mt-6 md:mt-14 px-9 hover:bg-amber-400 hover:text-white">
                START
              </button>
            </Link>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide4" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div id="slide2" className="carousel-item relative w-full">
          <img
            src="https://i.ibb.co.com/bMGDLvgk/image-3.jpg"
            className="w-full h-[500px] md:h-[800px] object-cover "
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div
            data-aos="slide-down"
            className="absolute text-white px-5 md:px-0 md:left-28 lg:left-80 top-[70px] md:top-[200px]"
          >
            <h2 className=" text-4xl md:text-6xl">Gardening Community</h2>
            <h1 className="font-semibold text-5xl md:text-7xl py-3">
              Community
            </h1>
            <h3 className="py-4 text-[18px] md:text-2xl">
              <Typewriter
                cursor
                cursorBlinking
                delaySpeed={2000}
                deleteSpeed={40}
                loop={0}
                typeSpeed={90}
                words={[
                  "Whether it’s greening a local area, starting a food",
                  "growing project or conserving an area for wildlife ",
                  "– community gardening can have a huge impact ",
                  "for both people and places",
                ]}
              />
            </h3>
            <Link>
              <button className="btn mt-6 md:mt-14 px-9 hover:bg-amber-400 hover:text-white">
                START
              </button>
            </Link>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div id="slide3" className="carousel-item relative w-full">
          <img
            src="https://i.postimg.cc/tJRBThWk/image-2.webp"
            className="w-full h-[500px] md:h-[800px] object-cover "
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div
            data-aos="slide-down"
            className="absolute text-white px-5 md:px-0 md:left-28 lg:left-80 top-[70px] md:top-[200px]"
          >
            <h3 className=" text-4xl md:text-6xl">
              <Typewriter
                cursor
                cursorBlinking
                delaySpeed={2000}
                deleteSpeed={40}
                loop={0}
                typeSpeed={90}
                words={[
                  "Hello Community",
                  "Welcome to",
                  "Gardening Community",
                  "Community",
                ]}
              />
            </h3>
            <p className="py-4 text-[18px] md:text-2xl">
              Whether it’s greening a local area, starting a food <br /> growing
              project or conserving an area for wildlife <br /> – community 
              gardening can have a huge impact <br /> for both people and places
            </p>
            <Link>
              <button className="btn mt-6 md:mt-14 px-9 hover:bg-amber-400 hover:text-white">
                START
              </button>
            </Link>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide4" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
        <div id="slide4" className="carousel-item relative w-full">
          <img
            src="https://i.postimg.cc/Xv0cqf05/image.webp"
            className="w-full h-[500px] md:h-[800px] object-cover "
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div
            data-aos="slide-down"
            className="absolute text-white px-5 md:px-0 md:left-28 lg:left-80 top-[70px] md:top-[200px]"
          >
            <h2 className=" text-4xl md:text-6xl">Gardening Community</h2>
            <h1 className="font-semibold text-5xl md:text-7xl py-3">
              Community
            </h1>
            <h3 className="py-4 text-[18px] md:text-2xl">
              <Typewriter
                cursor
                cursorBlinking
                delaySpeed={2000}
                deleteSpeed={40}
                loop={0}
                typeSpeed={90}
                words={[
                  "Whether it’s greening a local area, starting a food",
                  "growing project or conserving an area for wildlife ",
                  "– community gardening can have a huge impact ",
                  "for both people and places",
                ]}
              />
            </h3>
            <Link>
              <button className="btn mt-6 md:mt-14 px-9 hover:bg-amber-400 hover:text-white">
                START
              </button>
            </Link>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
