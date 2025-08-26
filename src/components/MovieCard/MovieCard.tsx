import { useState } from "react";
import FavouriteButton from "../FavouriteButton/FavouriteButton";
import Modal from "../Modal/Modal";


interface Props {
    kinopoiskId: number;
    nameRu: string;
    nameOriginal: string;
    posterUrl: string;
    posterUrlPreview: string;
    ratingKinopoisk: number;
    ratingImdb?: number;
    year: number;
    description?: string;
}


const MovieCard =({posterUrl,ratingImdb,nameRu,nameOriginal,ratingKinopoisk,year}:Props) =>{
    const [isOpen,setIsOpen]=useState<boolean>(false)
    const handleCardClick = () => {
        setIsOpen(true);
    };

    const handleCloseModal = () => {
        console.log("Modal close function called");
        setIsOpen(false);
    };

    
    return(
        <div className='relative w-[200px] rounded-2xl overflow-hidden bg-neutral-900 
        shadow-lg hover:scale-105 transition-transform will-change-transform duration-300'>
            <div onClick={handleCardClick} className="cursor-pointer w-full h-full">
                <div>{nameRu}</div>
                <img className='w-full h-auto object-cover' src={posterUrl}/>
            </div>
            {isOpen && <Modal  
                nameOriginal={nameOriginal} 
                ratingKinopoisk={ratingKinopoisk} 
                year={year}
                nameRu={nameRu} 
                posterUrl={posterUrl} 
                onClose={handleCloseModal}
            />}
            <div className="absolute bottom-2 right-2 z-10">
                <FavouriteButton/>
            </div>
            <div className="absolute bottom-0 left-0 w-full
            bg-gradient-to-t from-black/80 to-transparent p-2 
            text-sm text-white font-semibold">IMDB Rating: {ratingImdb}
            </div>
        </div>
        
    )
}
export default MovieCard;