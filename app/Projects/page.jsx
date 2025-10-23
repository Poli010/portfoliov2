'use client'
import Cards from "@/components/cards";
import SideBar from "@/components/sideBar";
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";

export default function Projects(){
        useEffect(() => {
            AOS.init({
            duration: 1000, // animation duration (ms)
            once: true,     // animation happens only once
            easing: 'ease-in-out', // smoother animation
        })
        }, []);

    return( 
        <>
            <div className="fixed inset-0">
                <div className="bg-[url(/images/projects.jpg)] bg-cover bg-center h-screen opacity-35"></div>
            </div>
            <SideBar/>
            <div className="absolute pt-16 px-4 w-full" data-aos="fade-up">
                <div>
                    <h1 className="text-white font-bold text-3xl md:text-3xl lg:text-4xl px-4">PROJECTS</h1>
                </div>
                <div className="w-full px-5 py-6">
                    <Cards/>
                </div>
            </div>
        </>
    );
}