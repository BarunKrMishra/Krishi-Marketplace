import React, { useEffect, useRef } from 'react';

const GoogleMap = ({ location, height = '300px', zoom = 10 }) => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || !location) return;

    const initMap = () => {
      if (window.google && window.google.maps) {
        const geocoder = new window.google.maps.Geocoder();
        const address = `${location.location_district}, ${location.location_state}, India`;

        geocoder.geocode({ address }, (results, status) => {
          if (status === 'OK' && results[0]) {
            const map = new window.google.maps.Map(mapRef.current, {
              zoom: zoom,
              center: results[0].geometry.location,
              mapTypeControl: true,
              streetViewControl: false
            });

            new window.google.maps.Marker({
              position: results[0].geometry.location,
              map: map,
              title: address
            });

            mapInstanceRef.current = map;
          }
        });
      }
    };

    // Load Google Maps script if not already loaded
    if (!window.google) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    } else {
      initMap();
    }
  }, [location, zoom]);

  return (
    <div
      ref={mapRef}
      style={{
        width: '100%',
        height: height,
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    />
  );
};

export default GoogleMap;

