import React, { useState, useRef, useEffect, useCallback } from 'react';
import axios from 'axios';

const LocationSelector = ({
    setValue,
    register,
    watch,
    errors,
    trigger,
    storageKey = 'vetLocation',
}) => {
    const [mapLoaded, setMapLoaded] = useState(false);
    const [mapInstance, setMapInstance] = useState(null);
    const [pincodeEntered, setPincodeEntered] = useState(false);
    const [pincodeArea, setPincodeArea] = useState(null);
    const [isMapFullscreen, setIsMapFullscreen] = useState(false);
    const [locationSelected, setLocationSelected] = useState(false);
    const [userLocation, setUserLocation] = useState(null);
    const mapRef = useRef(null);
    let mapMarker = null;

    // New states for confirmation modal
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);
    const [pendingAddress, setPendingAddress] = useState(null);
    const [pendingMarker, setPendingMarker] = useState(null);

    // Load Google Maps script
    const loadGoogleMapsScript = () => {
        if (window.google && window.google.maps) {
            setMapLoaded(true);
            return true;
        }

        if (!document.getElementById('google-maps-script')) {
            const script = document.createElement('script');
            script.id = 'google-maps-script';
            script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyCCQry1jnMQwz_GOOhEewP_uPOQGzFCJRU&libraries=places,geometry`;
            script.async = true;

            script.onload = () => {
                setMapLoaded(true);
            };

            script.onerror = (e) => {
                console.error('Error loading Google Maps script:', e);
            };

            document.head.appendChild(script);
        }
    };

    // Try to get user's location quietly without notifying the user
    const getUserLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                    };
                    setUserLocation(location);

                    // Initialize or update the map with user location
                    if (mapLoaded && !pincodeEntered) {
                        initializeMap(location);
                    }
                },
                (error) => {
                    console.error('Geolocation error:', error);
                    // Silently handle the error - just initialize the map with default location
                    if (mapLoaded && !pincodeEntered) {
                        initializeMap();
                    }
                },
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
            );
        } else {
            // Geolocation not supported, just initialize map with default
            if (mapLoaded && !pincodeEntered) {
                initializeMap();
            }
        }
    };

    // Prepare address data for confirmation modal
    const prepareAddressForConfirmation = (addressResult, location, marker) => {
        // Extract address components
        let streetNumber = '';
        let route = '';
        let sublocality = '';
        let locality = '';
        let subAdministrativeArea = '';
        let city = '';
        let state = '';
        let postalCode = '';

        addressResult.address_components.forEach((component) => {
            const types = component.types;

            if (types.includes('street_number')) {
                streetNumber = component.long_name;
            }
            if (types.includes('route')) {
                route = component.long_name;
            }
            if (types.includes('sublocality') || types.includes('sublocality_level_1')) {
                sublocality = component.long_name;
            }
            if (types.includes('locality')) {
                locality = component.long_name;
            }
            if (types.includes('administrative_area_level_3')) {
                city = component.long_name;
            }
            if (types.includes('administrative_area_level_1')) {
                state = component.long_name;
            }
            if (types.includes('postal_code')) {
                postalCode = component.long_name;

                // Auto-fill pincode field if it's empty
                const currentPincode = watch('pinCode');
                if (!currentPincode && postalCode) {
                    setValue('pinCode', postalCode);
                    handlePincodeChange({ target: { value: postalCode } });
                }
            }
        });

        // Build detailed address with available components
        const addressParts = [];

        if (streetNumber) addressParts.push(streetNumber);
        if (route) addressParts.push(route);

        if (sublocality && !streetNumber && !route) {
            addressParts.push(sublocality);
        } else if (sublocality) {
            addressParts.push(sublocality);
        }

        if (locality && !addressParts.includes(locality)) {
            addressParts.push(locality);
        }

        if (
            subAdministrativeArea &&
            !addressParts.some((part) => part.includes(subAdministrativeArea))
        ) {
            addressParts.push(subAdministrativeArea);
        }

        // Store pending data for confirmation modal
        setPendingAddress({
            streetAddress: addressParts.join(', '),
            city: city,
            state: state,
            exactLocation: addressResult.formatted_address,
            lat: location.lat,
            lng: location.lng,
        });

        // Store marker reference
        setPendingMarker(marker);

        // Show confirmation modal
        setShowConfirmationModal(true);
    };

    // Confirm the selected location and apply changes
    const confirmLocation = () => {
        if (!pendingAddress) return;

        // Update form fields
        setValue('address', pendingAddress.streetAddress);
        setValue('city', pendingAddress.city);
        setValue('state', pendingAddress.state);
        setValue('exactLocationAddress', pendingAddress.exactLocation);
        setValue('lat', pendingAddress.lat);
        setValue('lng', pendingAddress.lng);

        // Store coordinates in localStorage
        localStorage.setItem(
            storageKey,
            JSON.stringify({
                lat: pendingAddress.lat,
                lng: pendingAddress.lng,
            })
        );

        // Mark location as selected
        setLocationSelected(true);

        // Trigger validation for the hidden field
        trigger('exactLocationAddress');

        // Show visual confirmation on map
        if (mapInstance) {
            const confirmWindow = new window.google.maps.InfoWindow({
                content: '<div style="color:#4caf50; padding:5px;">Location confirmed!</div>',
                position: new window.google.maps.LatLng(pendingAddress.lat, pendingAddress.lng),
            });
            confirmWindow.open(mapInstance);
            setTimeout(() => confirmWindow.close(), 2000);
        }

        // Close confirmation modal
        setShowConfirmationModal(false);
        setPendingAddress(null);
        setPendingMarker(null);
        setIsMapFullscreen(false);
    };

    // Cancel location selection
    const cancelLocationSelection = () => {
        // Remove the pending marker from map
        if (pendingMarker && mapInstance) {
            pendingMarker.setMap(null);
        }

        // If there was a previously confirmed location, restore that marker
        const previousLocation = localStorage.getItem(storageKey);
        if (previousLocation && mapMarker && mapInstance) {
            try {
                const parsedLocation = JSON.parse(previousLocation);
                mapMarker.setPosition(
                    new window.google.maps.LatLng(parsedLocation.lat, parsedLocation.lng)
                );
                mapMarker.setMap(mapInstance);
            } catch (e) {
                console.error('Error restoring previous marker:', e);
            }
        }

        // Close confirmation modal
        setShowConfirmationModal(false);
        setPendingAddress(null);
        setPendingMarker(null);
    };

    // Initialize map
    const initializeMap = useCallback(
        (initialLocation = null) => {
            if (!mapLoaded || !window.google || !window.google.maps || !mapRef.current) {
                return;
            }

            try {
                // Default center (India)
                const defaultCenter = { lat: 20.5937, lng: 78.9629 };
                // Use provided location if available, otherwise use user location or default
                const center = initialLocation || userLocation || defaultCenter;

                const map = new window.google.maps.Map(mapRef.current, {
                    center: center,
                    zoom: pincodeEntered ? 14 : initialLocation || userLocation ? 15 : 5, // Reduced zoom from 17 to 14 for pincode
                    gestureHandling: 'greedy', // Allow map interaction regardless of pincode
                    streetViewControl: false,
                    mapTypeControl: true,
                    mapTypeControlOptions: {
                        style: window.google.maps.MapTypeControlStyle.HORIZONTAL_BAR,
                        position: window.google.maps.ControlPosition.TOP_RIGHT,
                    },
                    mapTypeId: window.google.maps.MapTypeId.HYBRID,
                    disableDoubleClickZoom: true,
                });

                setMapInstance(map);

                // Create geocoder for address lookup
                const geocoder = new window.google.maps.Geocoder();

                // If pincode is not entered, add click listener without the instruction window
                if (!pincodeEntered) {
                    // Listen for map click events even without pincode
                    map.addListener('dblclick', function (event) {
                        const clickedLocation = event.latLng;

                        // Remove previous markers
                        if (mapMarker) mapMarker.setMap(null);

                        // Create new marker
                        const newMarker = new window.google.maps.Marker({
                            position: clickedLocation,
                            map: map,
                            draggable: true,
                            animation: window.google.maps.Animation.DROP,
                        });

                        // Store marker reference
                        mapMarker = newMarker;

                        // Get address for confirmation
                        geocoder.geocode({ location: clickedLocation }, (results, status) => {
                            if (status === 'OK' && results && results[0]) {
                                prepareAddressForConfirmation(
                                    results[0],
                                    { lat: clickedLocation.lat(), lng: clickedLocation.lng() },
                                    newMarker
                                );
                            } else {
                                // If geocoding fails, show error
                                console.error('Geocoding failed:', status);
                                newMarker.setMap(null);

                                const infoWindow = new window.google.maps.InfoWindow({
                                    content:
                                        '<div style="color:#d32f2f; padding:5px;">Unable to find address for this location</div>',
                                    position: clickedLocation,
                                });
                                infoWindow.open(map);
                                setTimeout(() => infoWindow.close(), 3000);
                            }
                        });

                        // Add drag event listener to the marker
                        newMarker.addListener('dragend', function () {
                            const position = newMarker.getPosition();

                            // Get address for confirmation after drag
                            geocoder.geocode({ location: position }, (results, status) => {
                                if (status === 'OK' && results && results[0]) {
                                    prepareAddressForConfirmation(
                                        results[0],
                                        { lat: position.lat(), lng: position.lng() },
                                        newMarker
                                    );
                                } else {
                                    console.error('Geocoding failed after drag:', status);

                                    const infoWindow = new window.google.maps.InfoWindow({
                                        content:
                                            '<div style="color:#d32f2f; padding:5px;">Unable to find address for this location</div>',
                                        position: position,
                                    });
                                    infoWindow.open(map);
                                    setTimeout(() => infoWindow.close(), 3000);
                                }
                            });
                        });
                    });

                    return;
                }

                // If we have pincode area defined
                if (pincodeArea && pincodeArea.boundary) {
                    // Center the map on the pincode area
                    map.setCenter({
                        lat: pincodeArea.center.lat,
                        lng: pincodeArea.center.lng,
                    });
                    map.setZoom(14); // Reduced zoom level from 17 to 14

                    // Create an invisible polygon for boundary checking
                    const pincodePolygon = new window.google.maps.Polygon({
                        paths: pincodeArea.boundary,
                        visible: false,
                    });

                    // Function to check if point is within the boundary
                    const isPointInPolygon = (point) => {
                        return window.google.maps.geometry.poly.containsLocation(
                            point,
                            pincodePolygon
                        );
                    };

                    // Add click event listener
                    map.addListener('dblclick', function (event) {
                        const clickedLocation = event.latLng;
                        // Only allow placing marker if within the pincode boundary
                        if (isPointInPolygon(clickedLocation)) {
                            // Remove previous markers directly without updating state
                            if (mapMarker) mapMarker.setMap(null);

                            // Create new marker
                            const newMarker = new window.google.maps.Marker({
                                position: clickedLocation,
                                map: map,
                                draggable: true,
                                animation: window.google.maps.Animation.DROP,
                            });

                            // Store marker reference directly in variable without triggering state update
                            mapMarker = newMarker;

                            // Get address for confirmation
                            geocoder.geocode({ location: clickedLocation }, (results, status) => {
                                if (status === 'OK' && results && results[0]) {
                                    // Update state only once with final data after geocoding completes
                                    prepareAddressForConfirmation(
                                        results[0],
                                        { lat: clickedLocation.lat(), lng: clickedLocation.lng() },
                                        newMarker
                                    );
                                } else {
                                    // If geocoding fails, show error
                                    console.error('Geocoding failed:', status);
                                    newMarker.setMap(null);

                                    const infoWindow = new window.google.maps.InfoWindow({
                                        content:
                                            '<div style="color:#d32f2f; padding:5px;">Unable to find address for this location</div>',
                                        position: clickedLocation,
                                    });
                                    infoWindow.open(map);
                                    setTimeout(() => infoWindow.close(), 3000);
                                }
                            });

                            // Add drag event listener to the marker
                            newMarker.addListener('dragend', function () {
                                const position = newMarker.getPosition();

                                if (isPointInPolygon(position)) {
                                    // Get address for confirmation after drag
                                    geocoder.geocode({ location: position }, (results, status) => {
                                        if (status === 'OK' && results && results[0]) {
                                            prepareAddressForConfirmation(
                                                results[0],
                                                { lat: position.lat(), lng: position.lng() },
                                                newMarker
                                            );
                                        } else {
                                            console.error('Geocoding failed after drag:', status);

                                            const infoWindow = new window.google.maps.InfoWindow({
                                                content:
                                                    '<div style="color:#d32f2f; padding:5px;">Unable to find address for this location</div>',
                                                position: position,
                                            });
                                            infoWindow.open(map);
                                            setTimeout(() => infoWindow.close(), 3000);
                                        }
                                    });
                                } else {
                                    // If dragged outside the boundary, show an alert
                                    const infoWindow = new window.google.maps.InfoWindow({
                                        content:
                                            '<div style="color:#d32f2f; padding:5px;">Please place marker within the pincode area</div>',
                                        position: position,
                                    });
                                    infoWindow.open(map);
                                    setTimeout(() => infoWindow.close(), 3000);

                                    // Restore marker position if we have a valid location
                                    const lastPos = JSON.parse(localStorage.getItem(storageKey));
                                    if (lastPos) {
                                        newMarker.setPosition(
                                            new window.google.maps.LatLng(lastPos.lat, lastPos.lng)
                                        );
                                    }
                                }
                            });
                        } else {
                            // Alert the user if they clicked outside the boundary
                            const infoWindow = new window.google.maps.InfoWindow({
                                content:
                                    '<div style="color:#d32f2f; padding:5px;">Please select a location within the pincode area</div>',
                                position: clickedLocation,
                            });
                            infoWindow.open(map);
                            setTimeout(() => infoWindow.close(), 3000);
                        }
                    });

                    // If we have a saved location, place marker there
                    const savedLocation = localStorage.getItem(storageKey);
                    if (savedLocation) {
                        try {
                            const parsedLocation = JSON.parse(savedLocation);
                            const position = new window.google.maps.LatLng(
                                parsedLocation.lat,
                                parsedLocation.lng
                            );

                            if (isPointInPolygon(position)) {
                                mapMarker = new window.google.maps.Marker({
                                    position: position,
                                    map: map,
                                    draggable: true,
                                    animation: window.google.maps.Animation.DROP,
                                });

                                // Add drag event listener to the marker
                                mapMarker.addListener('dragend', function () {
                                    const newPosition = mapMarker.getPosition();

                                    if (isPointInPolygon(newPosition)) {
                                        // Get address for confirmation after drag
                                        geocoder.geocode(
                                            { location: newPosition },
                                            (results, status) => {
                                                if (status === 'OK' && results && results[0]) {
                                                    prepareAddressForConfirmation(
                                                        results[0],
                                                        {
                                                            lat: newPosition.lat(),
                                                            lng: newPosition.lng(),
                                                        },
                                                        mapMarker
                                                    );
                                                }
                                            }
                                        );
                                    }
                                });
                            }
                        } catch (e) {
                            console.error('Error loading saved location:', e);
                        }
                    }
                }
            } catch (error) {
                console.error('Error initializing map:', error);
            }
        },
        [mapLoaded, pincodeEntered, pincodeArea, userLocation, storageKey]
    );

    // Toggle fullscreen map
    const toggleMapFullscreen = () => {
        setIsMapFullscreen(!isMapFullscreen);
    };

    // Initialize map when API loads
    useEffect(() => {
        if (mapLoaded) {
            if (!pincodeEntered && !userLocation) {
                // Try to get user location, but proceed with default if unavailable
                getUserLocation();
                // Initialize with default in case geolocation is denied/unavailable
                initializeMap();
            } else {
                initializeMap();
            }
        }
    }, [mapLoaded, initializeMap, pincodeEntered, userLocation]);

    // Load Google Maps on component mount
    useEffect(() => {
        loadGoogleMapsScript();
    }, []);

    // Handle escape key for fullscreen mode
    useEffect(() => {
        const handleEscapeKey = (e) => {
            if (e.key === 'Escape' && isMapFullscreen) {
                setIsMapFullscreen(false);
            }
        };

        document.addEventListener('keydown', handleEscapeKey);
        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
        };
    }, [isMapFullscreen]);

    // Handle pincode input change
    const handlePincodeChange = async (e) => {
        const pincode = e.target.value;
        setPincodeEntered(false);
        setPincodeArea(null);
        setLocationSelected(false);
        // setValue('exactLocationAddress', '');

        // Clear address fields when pincode changes
        setValue('address', '');
        setValue('city', '');
        setValue('state', '');
        setValue('lat', '');
        setValue('lng', '');

        if (pincode.length === 6 && /^\d{6}$/.test(pincode)) {
            try {
                // Get city and state info
                const response = await axios.get(`https://api.postalpincode.in/pincode/${pincode}`);

                if (response.data[0].Status === 'Success' && response.data[0].PostOffice) {
                    const postOfficeData = response.data[0].PostOffice[0];
                    setValue('city', postOfficeData.District);
                    setValue('state', postOfficeData.State);

                    // Fetch detailed geographical data for this pincode
                    if (window.google && window.google.maps) {
                        const geocoder = new window.google.maps.Geocoder();
                        geocoder.geocode(
                            {
                                address: `${pincode}, ${postOfficeData.District}, ${postOfficeData.State}, India`,
                            },
                            (results, status) => {
                                if (status === 'OK' && results && results[0]) {
                                    const bounds = results[0].geometry.viewport;
                                    const ne = bounds.getNorthEast();
                                    const sw = bounds.getSouthWest();

                                    // Calculate boundary points
                                    const boundary = [
                                        { lat: ne.lat(), lng: ne.lng() },
                                        { lat: ne.lat(), lng: sw.lng() },
                                        { lat: sw.lat(), lng: sw.lng() },
                                        { lat: sw.lat(), lng: ne.lng() },
                                    ];

                                    // Get center of the area
                                    const center = {
                                        lat: (ne.lat() + sw.lat()) / 2,
                                        lng: (ne.lng() + sw.lng()) / 2,
                                    };

                                    // Set pincode area data
                                    setPincodeArea({
                                        boundary,
                                        center,
                                    });

                                    // Enable map interaction
                                    setPincodeEntered(true);
                                }
                            }
                        );
                    }
                }
            } catch (error) {
                console.error('Error fetching pincode data:', error);
            }
        }
    };

    useEffect(()=>{
        setValue('exactLocationAddress', "TEMP");
    }, [setValue])

    return (
        <>
            {/* Hidden fields for latitude and longitude */}
            <input type="hidden" {...register('lat')} />
            <input type="hidden" {...register('lng')} />

            {/* Pincode Field */}
            <div className="mb-4">
                <label htmlFor="pinCode" className="block mb-2 text-sm font-medium text-[#333333]">
                    Pin Code <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    id="pinCode"
                    maxLength={6}
                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                    placeholder="Pin Code"
                    {...register('pinCode', {
                        required: true,
                        pattern: {
                            value: /^\d{6}$/,
                            message: 'Pincode must be exactly 6 digits',
                        },
                        onChange: handlePincodeChange,
                    })}
                />
                {errors.pinCode && (
                    <span className="text-red-500">
                        {errors.pinCode.message || 'Postal code is required'}
                    </span>
                )}
            </div>

            {/* Hidden field to store exact pinpoint address */}
            {/*<input*/}
            {/*    type="hidden"*/}
            {/*    {...register('exactLocationAddress', {*/}
            {/*        required: 'Please select a specific location on the map',*/}
            {/*    })}*/}
            {/*/>*/}

            {/* Address Field */}
            <div className="mb-4">
                <label htmlFor="address" className="block mb-2 text-sm font-medium text-[#333333]">
                    Address
                </label>
                <input
                    autoComplete="new-password"
                    type="text"
                    id="address"
                    className="bg-white border border-[#dfdfdf] text-[#888888] text-sm rounded-lg focus:ring-[#f1d9ff] focus:border-[#f1d9ff] block w-full py-3 px-3"
                    placeholder="Enter Address"
                    {...register('address')}
                />
            </div>

            <div className="mb-4">
                <label htmlFor="city" className="block mb-2 text-sm font-medium text-[#333333]">
                    City
                </label>
                <input
                    type="text"
                    id="city"
                    className="bg-gray-100 border border-[#dfdfdf] text-gray-500 text-sm rounded-lg cursor-not-allowed block w-full py-3 px-3"
                    placeholder="Enter City"
                    disabled={true}
                    {...register('city')}
                />
            </div>

            {/* State Field */}
            <div className="mb-4">
                <label htmlFor="state" className="block mb-2 text-sm font-medium text-[#333333]">
                    State
                </label>
                <input
                    type="text"
                    id="state"
                    className="bg-gray-100 border border-[#dfdfdf] text-gray-500 text-sm rounded-lg cursor-not-allowed block w-full py-3 px-3"
                    placeholder="Enter State"
                    disabled={true}
                    {...register('state')}
                />
            </div>

            {/*<div className="mb-4 relative">*/}
            {/*    <label htmlFor="map" className="block mb-2 text-sm font-medium text-[#333333]">*/}
            {/*        Location*/}
            {/*        {errors.exactLocationAddress && (*/}
            {/*            <span className="text-red-500 ml-2 text-xs">*/}
            {/*                {errors.exactLocationAddress.message}*/}
            {/*            </span>*/}
            {/*        )}*/}
            {/*    </label>*/}
            {/*    <div className={isMapFullscreen ? 'fixed inset-0 z-50 p-4 bg-white' : ''}>*/}
            {/*        <div*/}
            {/*            ref={mapRef}*/}
            {/*            id="map"*/}
            {/*            onClick={!isMapFullscreen ? toggleMapFullscreen : undefined}*/}
            {/*            className={`${*/}
            {/*                isMapFullscreen ? 'h-full w-full' : 'h-[200px] w-full cursor-pointer'*/}
            {/*            } rounded-lg border ${locationSelected ? 'border-green-500' : 'border-[#dfdfdf]'} mb-2`}*/}
            {/*            style={{ background: '#f0f0f0' }}*/}
            {/*        ></div>*/}

            {/*        {isMapFullscreen && (*/}
            {/*            <>*/}
            {/*                <button*/}
            {/*                    onClick={toggleMapFullscreen}*/}
            {/*                    className="absolute top-6 right-6 bg-white p-2 rounded-full shadow-md z-50"*/}
            {/*                    aria-label="Close fullscreen map"*/}
            {/*                >*/}
            {/*                    <svg*/}
            {/*                        xmlns="http://www.w3.org/2000/svg"*/}
            {/*                        className="h-5 w-5"*/}
            {/*                        viewBox="0 0 20 20"*/}
            {/*                        fill="currentColor"*/}
            {/*                    >*/}
            {/*                        <path*/}
            {/*                            fillRule="evenodd"*/}
            {/*                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"*/}
            {/*                            clipRule="evenodd"*/}
            {/*                        />*/}
            {/*                    </svg>*/}
            {/*                </button>*/}
            {/*                <p className="absolute bottom-6 left-6 bg-white p-2 rounded shadow-md text-sm">*/}
            {/*                    Double-tap to place marker. Drag with one finger to move map. Press*/}
            {/*                    ESC to exit.*/}
            {/*                </p>*/}
            {/*            </>*/}
            {/*        )}*/}
            {/*    </div>*/}
            {/*    {!isMapFullscreen && (*/}
            {/*        <p*/}
            {/*            className={`text-xs ${locationSelected ? 'text-green-600' : 'text-gray-500'}`}*/}
            {/*        >*/}
            {/*            {locationSelected*/}
            {/*                ? '✓ Location selected! Tap to expand map, double-tap to adjust.'*/}
            {/*                : 'Tap to expand map, then double-tap to set your location.'}*/}
            {/*        </p>*/}
            {/*    )}*/}
            {/*</div>*/}

            {/*{showConfirmationModal && (*/}
            {/*    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50">*/}
            {/*        <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">*/}
            {/*            <h3 className="text-lg font-medium mb-2">Confirm Location</h3>*/}

            {/*            <div className="mb-4">*/}
            {/*                <p className="text-sm text-gray-600 mb-2">Is this location correct?</p>*/}

            {/*                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-3">*/}
            {/*                    {pendingAddress?.streetAddress && (*/}
            {/*                        <p className="font-medium mb-1">*/}
            {/*                            {pendingAddress.streetAddress}*/}
            {/*                        </p>*/}
            {/*                    )}*/}
            {/*                    <p className="text-sm">*/}
            {/*                        {pendingAddress?.city}, {pendingAddress?.state}*/}
            {/*                    </p>*/}
            {/*                </div>*/}

            {/*                <p className="text-xs text-gray-500 italic">*/}
            {/*                    {pendingAddress?.exactLocation}*/}
            {/*                </p>*/}
            {/*            </div>*/}

            {/*            <div className="flex justify-end gap-2">*/}
            {/*                <button*/}
            {/*                    type="button"*/}
            {/*                    className="px-4 py-2 border border-gray-300 rounded-lg text-sm"*/}
            {/*                    onClick={cancelLocationSelection}*/}
            {/*                >*/}
            {/*                    Cancel*/}
            {/*                </button>*/}
            {/*                <button*/}
            {/*                    type="button"*/}
            {/*                    className="px-4 py-2 bg-[#58b9d0] text-white rounded-lg text-sm"*/}
            {/*                    onClick={confirmLocation}*/}
            {/*                >*/}
            {/*                    Confirm Location*/}
            {/*                </button>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*)}*/}
        </>
    );
};

export default LocationSelector;
