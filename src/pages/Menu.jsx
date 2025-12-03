import InfiniteMenu from '../components/InfiniteMenu'
import { useNavigate } from 'react-router-dom'

const Menu = () => {
    const navigate = useNavigate();

    const items = [
        {
            image: 'https://picsum.photos/300/300?grayscale',
            link: '/',
            title: 'Home',
            description: 'This is pretty cool, right?'
        },
        {
            image: 'https://picsum.photos/400/400?grayscale',
            link: '/projects',
            title: 'Projects',
            description: 'This is pretty cool, right?'
        },
        {
            image: 'https://picsum.photos/500/500?grayscale',
            link: '/testimonials',
            title: 'Testimonials',
            description: 'This is pretty cool, right?'
        },
        {
            image: 'https://picsum.photos/600/600?grayscale',
            link: 'https://google.com/',
            title: 'External Link',
            description: 'This is pretty cool, right?'
        }
    ];

    const handleClose = () => {
        navigate(-1);
    }

    return (
        <div className="w-screen h-screen overflow-hidden bg-black relative">
            {/* Close Button */}
            <button
                onClick={handleClose}
                className="fixed top-3 right-3 sm:top-5 sm:right-5 z-50 w-10 h-10 sm:w-12 sm:h-12 bg-transparent hover:bg-[#ED5A2E] text-white hover:text-white hover:opacity-45 border-white border rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
                aria-label="Close menu"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
            </button>

            <div className="w-full text-amber-50 h-full">
                <InfiniteMenu items={items} />
            </div>
        </div>
    )
}

export default Menu