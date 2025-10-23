'use client'
import SideBar from "@/components/sideBar";
import { Typewriter } from 'react-simple-typewriter';
import { Download } from "lucide-react";
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";

export default function Index(){
    useEffect(() => {
        AOS.init({
        duration: 1000, // animation duration (ms)
        once: true,     // animation happens only once
        easing: 'ease-in-out', // smoother animation
    })
    }, [])
    
    function downloadCV(){
        const link = document.createElement("a");
        link.href = "/CV/ARNOLD_IVAN_POLICARPIO_CV.pdf";
        link.download = "Arnold-Ivan-Policarpio-CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
    return(
        <>
            <div className="fixed inset-0">
                <div className="bg-[url(/images/aboutme.jpg)] bg-cover bg-center h-screen opacity-35"></div>
            </div>
            <SideBar/>
            <div className="absolute top-0 w-full" >
              <div className="flex flex-col items-center p-5 pt-20 md:flex-row md:justify-center md:h-screen lg:px-10 xl:px-52 ">
                <img src="/images/aboutme.jpg" alt="" className="max-w-[290px] lg:max-w-[400px] rounded-md" data-aos="fade-right"/>
                <div className="p-4 " data-aos="fade-right">
                    <h1 className="text-white font-bold text-3xl md:text-3xl lg:text-4xl">ABOUT ME</h1>
                    <p className="text-white text-xl pt-3 pb-1 md:text-2xl">Hi, I’m  
                        <span className="bg-red-500 text-white font-bold ml-1">  
                            <Typewriter
                                words={['Arnold Ivan Policarpio']}
                                loop={true}
                                cursor
                                cursorStyle="_"
                                typeSpeed={100}
                                deleteSpeed={50}
                                delaySpeed={2000}
                            />
                        </span>
                    </p>
                    <p className="text-sm text-white md:text-sm lg:text-lg ">A web developer experienced in full-stack development, specializing in Next.js, React, Tailwind CSS, and MySQL to create responsive and efficient web applications. Skilled in building secure APIs, managing databases, and developing user-friendly interfaces that enhance productivity and workflow efficiency.</p>
                    <button className="flex items-center justify-center text-white bg-blue-500 w-full cursor-pointer h-10 mt-2 rounded-md hover:bg-blue-700 transition duration-500" onClick={downloadCV}>Download CV <span className="ml-1"><Download size={18}/></span></button>
                </div>
              </div>
            </div>
        
        </>
    );
}