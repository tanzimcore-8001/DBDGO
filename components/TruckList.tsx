import React from 'react';
import { Truck } from '../types';
import TruckCard from './TruckCard';

interface TruckListProps {
  trucks: Truck[];
  onBook: (truck: Truck) => void;
  recommendedTruckName?: string | null;
}

const TruckList: React.FC<TruckListProps> = ({ trucks, onBook, recommendedTruckName }) => {
  if (trucks.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">No trucks found</h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {trucks.map((truck) => (
        <div key={truck.id} id={`truck-${truck.id}`}>
          <TruckCard
            truck={truck}
            onBook={onBook}
            isRecommended={truck.name === recommendedTruckName}
          />
        </div>
      ))}
    </div>
  );
};

export default TruckList;
