'use client'

import { useEffect, useState } from "react";
export default function Loading({setIsLoading}){
    const [progress, setProgress] = useState(0)
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if(prev >= 100){
                    clearInterval(timer);
                    setTimeout(() => setIsLoading(false), 100)
                    return 100;
                }
                return prev + 5;
            });
        }, 10);
        return () => clearInterval(timer)
    }, [setIsLoading]);
    return(
        <>
            <div className="fixed top-0 bg-white  h-screen w-full z-50">
                <div className="h-screen flex justify-center items-center">
                    <div>
                        <div className="w-[300px]">
                            <img src="/Videos/loader.gif"></img>
                           
                            <p className="text-center mt-1">Loading please wait. . .</p>
                        </div>
                        
                    </div>
                    
                </div>
            </div>
        </>
    );
}