'use client'
import { Loader, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AOS from 'aos'
import 'aos/dist/aos.css'


export default function SideBar(){
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const [loading, setIsLoading] = useState(false);
    useEffect(() => {
            AOS.init({
            duration: 1000, // animation duration (ms)
            once: true,     // animation happens only once
            easing: 'ease-in-out', // smoother animation
        })
        }, [])
    function openMenu(){
        setIsOpen(true);
    }

    function handleClick(){
        setIsLoading(true);
    }

    const links = [
        {
            name: 'About Me',
            href: '/'
        },
                {
            name: 'Contacts',
            href: '/Contacts'
        },
                {
            name: 'Projects',
            href: '/Projects'
        },
    ]
    return(
        <>  
            {loading ? (
                <div className="fixed top-0 h-screen w-full z-30 bg-white opacity-30">
                    <div className="flex flex-col items-center justify-center h-screen">
                        <Loader className="animate-spin" size={35}/>
                        <p className="animate-pulse">Loading please wait. . .</p>
                    </div>
                    
                </div>
            ) : (
                <div className="fixed top-0 p-3 z-20 text-white w-full" data-aos="fade-in"> 
                    <div className={`fixed top-0 left-0 bg-gray-300 transition-all duration-500 lg:w-full lg:opacity-100 lg:bg-transparent ${isOpen ? ' h-screen w-[300px] opacity-100' : 'opacity-0 w-0 overflow-hidden'} `}>
                        <div className="p-2 flex items-center lg:hidden">
                            <img src="/Logo/cool.png" alt="" width={70}/>
                            <p className="text-red-700 font-bold text-lg">Arnold Ivan Policarpio</p>
                        </div>
                        <div className="flex flex-col items-center lg:flex-row lg:px-80 lg:mt-3">
                            {links.map(link => (
                                <Link key={link.href} href={link.href} className={`py-3 w-full text-center lg:text-xl text-black lg:text-white lg:hover:text-red-500 lg:hover:tracking-[1px] transition-all duration-500 ${pathname === link.href ? 'bg-red-900 text-white lg:bg-transparent lg:text-red-500!' : ''}`} onClick={handleClick}>{link.name}</Link>
                            ))}
                        </div>
                        <img src="/Logo/download (4).png" alt="Zinitsu Image" title="ZENITSU!!!!" className="lg:hidden"/>
                    </div>
                    <Menu className={`fixed top-3 cursor-pointer lg:hidden ${isOpen ? 'hidden' : 'block'}`} size={30} onClick={openMenu}/>
                    <X className={`fixed top-3 left-76 cursor-pointer lg:hidden ${isOpen ? 'block' : 'hidden'}`} size={30} onClick={() => setIsOpen(false)}/>
                </div>
            )}
        </>
    );
}