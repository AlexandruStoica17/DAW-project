import React, { useEffect, useState, ReactNode } from 'react';

interface Location {
  lat: number | null;
  lon: number | null;
}

interface GeolocationProps {
  children: ReactNode;
}

const GeolocationComponent: React.FC<GeolocationProps> = ({ children }) => {
  const [location, setLocation] = useState<Location>({ lat: null, lon: null });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation({ lat: latitude, lon: longitude });
          localStorage.setItem('userLocation', JSON.stringify({ lat: latitude, lon: longitude }));
        },
        (error) => {
          console.error('Error getting geolocation', error);
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  }, []);

  return (
    <div>
      {location.lat !== null && location.lon !== null ? (
        <>
          <p>Your location: Latitude: {location.lat}, Longitude: {location.lon}</p>
          {children}
        </>
      ) : (
        <p>Locating...</p>
      )}
    </div>
  );
};

export default GeolocationComponent;
