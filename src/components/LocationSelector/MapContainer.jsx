import React, { useRef, useEffect, useState } from 'react';
import { GOOGLE_MAPS_CONFIG } from '../../constants';

const MapContainer = ({
    onLocationSelect,
    initialLocation,
    isFullscreen = false,
    onToggleFullscreen,
    disabled = false
}) => {
    const mapRef = useRef(null);
    const [mapInstance, setMapInstance] = useState(null);
    const [marker, setMarker] = useState(null);
    const [mapLoaded, setMapLoaded] = useState(false);

    // Default location (Mumbai, India)
    const defaultLocation = { lat: 19.0760, lng: 72.8777 };

    // Load Google Maps script
    useEffect(() => {
        const loadScript = () => {
            if (window.google && window.google.maps) {
                setMapLoaded(true);
                return;
            }

            if (!document.getElementById('google-maps-script')) {
                const script = document.createElement('script');
                script.id = 'google-maps-script';
                script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.API_KEY}&libraries=places,geometry`;
                script.async = true;
                script.onload = () => setMapLoaded(true);
                script.onerror = (e) => console.error('Error loading Google Maps:', e);
                document.head.appendChild(script);
            }
        };

        loadScript();
    }, []);

    // Initialize map when script is loaded
    useEffect(() => {
        if (mapLoaded && mapRef.current && !mapInstance) {
            initializeMap();
        }
    }, [mapLoaded, mapInstance]);

    // Update map location when initialLocation changes
    useEffect(() => {
        if (mapInstance && initialLocation) {
            updateMapLocation(initialLocation);
        }
    }, [mapInstance, initialLocation]);

    const initializeMap = () => {
        if (!window.google || !mapRef.current) return;

        const location = initialLocation || defaultLocation;
        
        const map = new window.google.maps.Map(mapRef.current, {
            center: location,
            zoom: 15,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
            zoomControl: true,
            styles: GOOGLE_MAPS_CONFIG.MAP_STYLES
        });

        setMapInstance(map);

        // Add marker
        const newMarker = new window.google.maps.Marker({
            position: location,
            map: map,
            draggable: !disabled,
            title: 'Selected Location',
            icon: {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="16" cy="16" r="8" fill="#3B82F6" stroke="white" stroke-width="2"/>
                    </svg>
                `),
                scaledSize: new window.google.maps.Size(32, 32),
                anchor: new window.google.maps.Point(16, 16)
            }
        });

        setMarker(newMarker);

        // Add click listener
        if (!disabled) {
            map.addListener('click', (event) => {
                handleMapClick(event.latLng, map, newMarker);
            });

            // Add drag listener for marker
            newMarker.addListener('dragend', (event) => {
                handleMapClick(event.latLng, map, newMarker);
            });
        }
    };

    const updateMapLocation = (location) => {
        if (!mapInstance || !marker) return;

        mapInstance.setCenter(location);
        marker.setPosition(location);
        
        // Optionally adjust zoom
        if (mapInstance.getZoom() < 15) {
            mapInstance.setZoom(15);
        }
    };

    const handleMapClick = async (latLng, map, marker) => {
        if (disabled) return;

        const location = {
            lat: latLng.lat(),
            lng: latLng.lng()
        };

        // Update marker position
        marker.setPosition(location);
        map.panTo(location);

        // Get address from coordinates
        try {
            const geocoder = new window.google.maps.Geocoder();
            const results = await new Promise((resolve, reject) => {
                geocoder.geocode({ location }, (results, status) => {
                    if (status === 'OK' && results[0]) {
                        resolve(results);
                    } else {
                        reject(new Error('Geocoding failed'));
                    }
                });
            });

            if (results[0]) {
                const addressData = parseAddressComponents(results[0]);
                onLocationSelect?.({
                    ...location,
                    ...addressData,
                    formattedAddress: results[0].formatted_address
                });
            }
        } catch (error) {
            console.error('Error getting address:', error);
            onLocationSelect?.(location);
        }
    };

    const parseAddressComponents = (result) => {
        const components = {};
        
        result.address_components.forEach((component) => {
            const types = component.types;
            
            if (types.includes('postal_code')) {
                components.pinCode = component.long_name;
            } else if (types.includes('locality')) {
                components.city = component.long_name;
            } else if (types.includes('administrative_area_level_1')) {
                components.state = component.long_name;
            } else if (types.includes('country')) {
                components.country = component.long_name;
            } else if (types.includes('sublocality') || types.includes('neighborhood')) {
                components.area = component.long_name;
            }
        });

        components.address = result.formatted_address;
        return components;
    };

    return (
        <div className={`map-container ${isFullscreen ? 'fullscreen' : 'normal'}`}>
            {/* Map Header */}
            <div className="map-header flex justify-between items-center p-3 bg-gray-50 border-b">
                <h3 className="text-lg font-medium">Select Location</h3>
                
                <div className="map-controls flex space-x-2">
                    {onToggleFullscreen && (
                        <button
                            type="button"
                            onClick={onToggleFullscreen}
                            className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-200 rounded"
                            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                        >
                            {isFullscreen ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            )}
                        </button>
                    )}
                </div>
            </div>

            {/* Map */}
            <div 
                ref={mapRef} 
                className={`map-element ${
                    isFullscreen 
                        ? 'h-screen w-screen' 
                        : 'h-96 w-full'
                }`}
                style={{ minHeight: isFullscreen ? '100vh' : '384px' }}
            />

            {/* Map Instructions */}
            {!disabled && (
                <div className="map-instructions p-3 bg-blue-50 text-blue-700 text-sm">
                    <p className="flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        Click on the map or drag the marker to select your location
                    </p>
                </div>
            )}

            {/* Loading overlay */}
            {!mapLoaded && (
                <div className="map-loading absolute inset-0 flex items-center justify-center bg-gray-100">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                        <p className="text-gray-600">Loading map...</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MapContainer;