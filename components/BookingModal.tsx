import React, { useState, useEffect } from 'react';
import { Truck } from '../types';

interface BookingModalProps {
  truck: Truck | null;
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ truck, isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);
  
  const handleClose = () => {
    setIsAnimatingOut(true);
    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
      setIsAnimatingOut(false);
    }, 300); // Match animation duration
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
        handleClose();
    }, 3000);
  }
  
  useEffect(() => {
      const handleEsc = (event: KeyboardEvent) => {
         if (event.key === 'Escape') {
            handleClose();
         }
      };
      if (isOpen) {
        window.addEventListener('keydown', handleEsc);
      }

      return () => {
        window.removeEventListener('keydown', handleEsc);
      };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen && !isAnimatingOut) return null;
  
  const today = new Date().toISOString().split('T')[0];

  return (
    <div 
        className={`fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300 ${isAnimatingOut || !isOpen ? 'opacity-0' : 'opacity-100'}`} 
        onClick={handleClose}
    >
      <div
        className={`bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-lg transform transition-all duration-300 ${isAnimatingOut || !isOpen ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {isSubmitted ? (
            <div className="p-8 text-center">
                <svg className="mx-auto h-16 w-16 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">Booking Confirmed!</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">Thank you for renting with Trent a Truck. You'll receive a confirmation email shortly.</p>
            </div>
        ) : (
            <>
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Book: {truck?.name}</h2>
                    {/* FIX: Remove reference to deprecated 'pricePerDay' property */}
                    <p className="text-gray-500 dark:text-gray-400">{truck?.type}</p>
                  </div>
                   <button onClick={handleClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                   </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="pickup" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Pickup Date</label>
                            <input type="date" id="pickup" name="pickup" min={today} required className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm text-gray-900 dark:text-white p-2" />
                        </div>
                        <div>
                            <label htmlFor="return" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Return Date</label>
                            <input type="date" id="return" name="return" min={today} required className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm text-gray-900 dark:text-white p-2" />
                        </div>
                        </div>
                        <div className="mt-4">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                            <input type="text" id="name" name="name" required className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm text-gray-900 dark:text-white p-2" placeholder="John Doe" />
                        </div>
                        <div className="mt-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                            <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-md border-gray-300 dark:bg-gray-700 dark:border-gray-600 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm text-gray-900 dark:text-white p-2" placeholder="you@example.com" />
                        </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 flex justify-end gap-4 rounded-b-lg">
                      <button type="button" onClick={handleClose} className="py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        Cancel
                      </button>
                      <button type="submit" className="py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Confirm Booking
                      </button>
                    </div>
                </form>
            </>
        )}
      </div>
    </div>
  );
};
export default BookingModal;
