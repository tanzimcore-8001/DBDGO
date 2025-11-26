import React, { useState } from 'react';
import { getTruckRecommendation } from '../services/geminiService';
import { Truck } from '../types';

interface RecommendationProps {
  trucks: Truck[];
  onRecommendation: (truckName: string) => void;
}

const Recommendation: React.FC<RecommendationProps> = ({ trucks, onRecommendation }) => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError(null);
    try {
      const recommendedName = await getTruckRecommendation(query, trucks);
      onRecommendation(recommendedName);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-800 dark:to-indigo-900 p-6 rounded-lg shadow-lg mb-8 text-white">
      <h2 className="text-2xl font-bold mb-2">Need a Recommendation?</h2>
      <p className="mb-4 text-blue-100 dark:text-blue-200">Describe what you need to haul, and our AI will suggest the perfect truck for you!</p>
      <form onSubmit={handleGetRecommendation} className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow p-3 rounded-md text-gray-900 dark:bg-gray-700 dark:text-white border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-yellow-400"
          placeholder="e.g., 'I'm moving my 1-bedroom apartment'"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-bold py-3 px-6 rounded-md transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Thinking...
            </>
          ) : (
            'Get Suggestion'
          )}
        </button>
      </form>
      {error && <p className="mt-4 text-red-200 bg-red-800/50 p-3 rounded-md">{error}</p>}
    </div>
  );
};

export default Recommendation;
