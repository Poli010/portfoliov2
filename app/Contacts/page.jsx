'use client'
import SideBar from "@/components/sideBar";
import { Mail, Phone, Github, Send, Loader} from "lucide-react";
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect, useState } from "react";
import axios from "axios";
import SuccessModal from "@/components/successModal";

export default function Contacts(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    useEffect(() => {
        AOS.init({
        duration: 1000, // animation duration (ms)
        once: true,     // animation happens only once
        easing: 'ease-in-out', // smoother animation
    })
    }, []);

    function SendMessage(e){
        e.preventDefault();
        setIsClicked(true);
        axios.post('https://portfoliov2-lake-nine.vercel.app/api/send-email',{
            name: name,
            email: email,
            message: message
        }).then(response => {
            if(response.status === 200){
                setShowSuccessModal(true)
                setIsClicked(false);
            }
        }).catch(error => {
            if(error.response.status === 400){
                setIsClicked(false)
            }
        })
    }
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
                        <form className="" onSubmit={SendMessage}>
                            <input type="text" className="bg-white w-full h-12 p-2 rounded-md mt-3" placeholder="Please enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
                            <input type="email" className="bg-white w-full h-12 p-2 rounded-md mt-3" placeholder="Please enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required/>
                            <textarea className="bg-white w-full h-30 rounded-md mt-3 p-2" placeholder="Send me a message😊" value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
                            {isClicked ? <button className="flex items-center justify-center text-white bg-[#2471CB] h-10 w-full rounded-md mt-2" disabled>Sending Message. . . <Loader className="animate-spin"/></button>
                            : 
                             <button className="flex items-center justify-center text-white bg-[#2471CB] w-full cursor-pointer h-10 mt-2 rounded-md hover:bg-[#17477e] transition duration-500">Send Message <Send size={16} className="ml-1"/></button>
                            }
                        </form>
                    </div>
                    <img src="/images/contacts.jpg" alt="" className="max-w-[290px] lg:max-w-[400px] rounded-md mt-10 pb-10"/>
                </div>
            </div>
            <SuccessModal showSuccessModal={showSuccessModal} continueBtn={() => window.location.reload()}/>
        </>
    );
}