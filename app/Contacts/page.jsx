'use client'
import SideBar from "@/components/sideBar";
import { Mail, Phone, Github, Send} from "lucide-react";
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from "react";
export default function Contacts(){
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
                <div className="bg-[url(/images/contacts.jpg)] bg-cover bg-center h-screen opacity-35"></div>
            </div>
            <SideBar/>
            <div className="absolute top-0  w-full" data-aos="fade-right">
                <div className="flex flex-col items-center p-5 pt-20 md:flex-row md:justify-center md:h-screen lg:px-10 xl:px-40 ">
                    <div className="p-4">
                        <h1 className="text-white font-bold text-3xl md:text-3xl lg:text-4xl">CONTACT ME</h1>
                        <div className="mt-5 text-white text-sm">
                            <a href="mailto:ivanpolicarpio015@gmail.com" className="flex items-center pb-2 hover:text-blue-500 transition duration-500"><Mail/>ivanpolicarpio015@gmail.com</a>
                            <a href="tel:+639485905921" className="flex items-center pb-2 hover:text-blue-500 transition duration-500"><Phone/>+63-948-590-5921</a>
                            <a href="https://github.com/Poli010" target="_blank" className="flex items-center pb-2 hover:text-blue-500 transition duration-500"><Github/>https://github.com/Poli010</a>
                        </div>
                        <form>
                            <input type="email" className="bg-white w-full h-12 p-2 rounded-md" placeholder="Please enter your email" required/>
                            <textarea className="bg-white w-full h-30 rounded-md mt-3 p-2" placeholder="Send me a message😊" required></textarea>
                            <button  className="flex items-center justify-center text-white bg-[#2471CB] w-full cursor-pointer h-10 mt-2 rounded-md hover:bg-[#17477e] transition duration-500">Send Message <Send size={16} className="ml-1"/></button>
                        </form>
                    </div>
                    <img src="/images/contacts.jpg" alt="" className="max-w-[290px] lg:max-w-[400px] rounded-md mt-10 pb-10"/>
                </div>
            </div>
        </>
    );
}