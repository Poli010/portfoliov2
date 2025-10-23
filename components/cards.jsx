"use client";
import Projects from '@/app/Data/projects.json';
export default function Cards(){
    return(
        <>
            <div className="flex justify-center lg:bg-white lg:justify-normal h-[490px] lg:h-[490px] overflow-y-scroll lg:overflow-x-scroll lg:overflow-y-hidden rounded-md">
                <div className="flex flex-col w-full md:w-[500px] lg:flex-row lg:w-max  lg:px-5">
                    {Projects.map((project, index) => (
                        <div key={index} className="bg-white h-auto w-full lg:w-[400px] lg:h-[470px] rounded-md mb-10 lg:mb-0 lg:mx-2 shadow-2xl">
                            <div className="p-2">
                                <video src={project.video} className="rounded-md h-55" autoPlay muted loop controls></video>
                            </div>
                            <div className="px-2 h-20">
                                <h1 className="font-semibold text-lg">{project.title}</h1>
                                <p className="text-sm">{project.Description}</p>
                            </div>
                            <div className="px-2 p-2 h-20 mt-7">
                                <h2 className="font-semibold">Tech Stack</h2>
                                <p className="text-sm">{project.Tech_Stack_Info}</p>
                            </div>
                            <div className="p-2 pb-5 mt-auto">
                                <a href={project.link} target="_blank" className="flex items-center justify-center bg-blue-500 hover:bg-blue-700 transition duration-500 text-white w-full h-10  rounded-md">{project.buttonTitle}</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

