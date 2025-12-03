
const ProjectCard = ({ image, image2 }) => {
    return (
        <>
            <div className="w-full sm:w-1/2 h-full hover:rounded-4xl relative transition-all ease-in-out duration-300 overflow-hidden">
                <img className="w-full h-full object-cover" src={image} alt="" />
                <div className="absolute left-0 top-0 w-full h-full bg-black/20 opacity-0 hover:opacity-100 ease-in duration-300 ">
                    <div className="absolute left-1/2 top-1/2 cursor-pointer -translate-x-1/2 -translate-y-1/2 border-2 border-white px-3 sm:px-4 md:px-5 pb-3 sm:pb-4 pt-1 sm:pt-2 rounded-4xl flex items-center justify-center">
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-none">View Projects</h1>
                    </div>
                </div>
            </div>
            <div className="w-full sm:w-1/2 h-full hover:rounded-4xl relative transition-all ease-in-out duration-300 overflow-hidden">
                <img className="w-full h-full object-cover" src={image2} alt="" />
                <div className="absolute left-0 top-0 w-full h-full bg-black/20 opacity-0 hover:opacity-100 ease-in duration-300 ">
                    <div className="absolute left-1/2 top-1/2 cursor-pointer -translate-x-1/2 -translate-y-1/2 border-2 border-white px-3 sm:px-4 md:px-5 pb-3 sm:pb-4 pt-1 sm:pt-2 rounded-4xl flex items-center justify-center">
                        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-none">View Projects</h1>
                    </div>
                </div>
            </div>

        </>

    )
}

export default ProjectCard