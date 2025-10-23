import { CircleCheck } from "lucide-react";
export default function SuccessModal({showSuccessModal, continueBtn}){
    return(
        <>
        <div className={`${showSuccessModal ? "fixed top-0 bg-black opacity-30 h-screen w-full z-20" : ""}`}></div>
            <div className={`min-h-56 w-max z-30 fixed top-[50%] left-[50%] shadow-xl/30 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-sm transition duration-500 ${showSuccessModal ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}>
                <div className="flex flex-col items-center mt-5">
                    <h1 className="bg-green-100 p-2 rounded-[50%]"><CircleCheck color="green" width={70} height={70} strokeWidth={1}/></h1>
                    <h1 className="font-bold text-lg mt-2">THANKS FOR REACHING OUT!</h1>
                    <p className="w-[400px] p-3 text-center text-sm md:w-[495px] lg:w-[550px] xl:w-[460px]">Your message has been successfully sent to me. </p>
                    <button className="w-[350px] h-12 rounded-md bg-green-500 cursor-pointer transition duration-500 hover:bg-green-700 mt-2 mb-5" onClick={continueBtn}>Confirm</button>
                </div>
            </div>
        </>
    );
}