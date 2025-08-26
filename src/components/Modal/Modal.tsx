import { createPortal } from "react-dom";
import { useEffect } from "react";

interface Props {
    onClose: () => void;
    nameRu: string;
    nameOriginal: string;
    posterUrl: string;
    ratingKinopoisk: number;
    year: number;
    description?: string;
}

const Modal = ({ nameRu, nameOriginal, posterUrl, ratingKinopoisk, year, description, onClose }: Props) => {
    
    // Закрытие по ESC
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    // Блокировка скролла
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return createPortal(
        <div 
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div 
                onClick={(e) => e.stopPropagation()} 
                className="relative w-full max-w-2xl bg-neutral-900 text-white p-6 rounded-2xl shadow-lg max-h-[90vh] overflow-y-auto">
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                    }} 
                    className="absolute top-4 right-4 text-white text-2xl hover:text-red-600 transition z-10 bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center"
                >
                    ×
                </button>
                
                <div className="flex flex-col md:flex-row gap-6">
                    <img 
                        src={posterUrl} 
                        alt={nameRu} 
                        className="w-full md:w-1/3 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold mb-2">{nameRu}</h2>
                        {nameOriginal && nameOriginal !== nameRu && (
                            <p className="text-gray-400 mb-4">{nameOriginal}</p>
                        )}
                        
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <span className="text-gray-400">Год: </span>
                                <span className="font-semibold">{year}</span>
                            </div>
                            <div>
                                <span className="text-gray-400">Рейтинг: </span>
                                <span className="font-semibold text-yellow-400">{ratingKinopoisk}</span>
                            </div>
                        </div>
                        
                        {description && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">Описание</h3>
                                <p className="text-gray-300">{description}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;