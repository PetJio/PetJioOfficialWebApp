// Geocoding services

import axios from 'axios';
import { GOOGLE_MAPS_CONFIG } from '../constants/location';

class GeocodeService {
    constructor() {
        this.apiKey = GOOGLE_MAPS_CONFIG.API_KEY;
        this.baseUrl = 'https://maps.googleapis.com/maps/api/geocode/json';
    }

    // Get location from pincode
    async getLocationFromPincode(pincode) {
        try {
            const response = await axios.get(this.baseUrl, {
                params: {
                    address: `${pincode}, India`,
                    key: this.apiKey,
                }
            });

            if (response.data.status === 'OK' && response.data.results.length > 0) {
                const result = response.data.results[0];
                return this.parseGeocodeResult(result);
            }
            
            throw new Error('No results found for this pincode');
        } catch (error) {
            console.error('Pincode geocoding error:', error);
            throw error;
        }
    }

    // Reverse geocode - get address from coordinates
    async reverseGeocode(lat, lng) {
        try {
            const response = await axios.get(this.baseUrl, {
                params: {
                    latlng: `${lat},${lng}`,
                    key: this.apiKey,
                }
            });

            if (response.data.status === 'OK' && response.data.results.length > 0) {
                const result = response.data.results[0];
                return this.parseGeocodeResult(result);
            }
            
            throw new Error('No address found for these coordinates');
        } catch (error) {
            console.error('Reverse geocoding error:', error);
            throw error;
        }
    }

    // Forward geocode - get coordinates from address
    async forwardGeocode(address) {
        try {
            const response = await axios.get(this.baseUrl, {
                params: {
                    address: address,
                    key: this.apiKey,
                }
            });

            if (response.data.status === 'OK' && response.data.results.length > 0) {
                const result = response.data.results[0];
                return this.parseGeocodeResult(result);
            }
            
            throw new Error('No coordinates found for this address');
        } catch (error) {
            console.error('Forward geocoding error:', error);
            throw error;
        }
    }

    // Parse geocode result into standardized format
    parseGeocodeResult(result) {
        const location = result.geometry.location;
        const components = {};

        // Extract address components
        result.address_components.forEach((component) => {
            const types = component.types;

            if (types.includes('street_number')) {
                components.streetNumber = component.long_name;
            } else if (types.includes('route')) {
                components.route = component.long_name;
            } else if (types.includes('sublocality') || types.includes('sublocality_level_1')) {
                components.sublocality = component.long_name;
            } else if (types.includes('locality')) {
                components.locality = component.long_name;
                components.city = component.long_name;
            } else if (types.includes('administrative_area_level_2')) {
                components.district = component.long_name;
            } else if (types.includes('administrative_area_level_1')) {
                components.state = component.long_name;
            } else if (types.includes('country')) {
                components.country = component.long_name;
                components.countryCode = component.short_name;
            } else if (types.includes('postal_code')) {
                components.pinCode = component.long_name;
            }
        });

        // Construct formatted address
        const addressParts = [
            components.streetNumber,
            components.route,
            components.sublocality,
            components.locality
        ].filter(Boolean);

        return {
            lat: location.lat,
            lng: location.lng,
            address: addressParts.join(', ') || result.formatted_address,
            formattedAddress: result.formatted_address,
            city: components.city || components.locality,
            state: components.state,
            pinCode: components.pinCode,
            country: components.country,
            countryCode: components.countryCode,
            district: components.district,
            sublocality: components.sublocality,
            placeId: result.place_id,
            ...components
        };
    }

    // Get nearby places
    async getNearbyPlaces(lat, lng, type = 'veterinary_care', radius = 5000) {
        try {
            const response = await axios.get('https://maps.googleapis.com/maps/api/place/nearbysearch/json', {
                params: {
                    location: `${lat},${lng}`,
                    radius: radius,
                    type: type,
                    key: this.apiKey,
                }
            });

            if (response.data.status === 'OK') {
                return response.data.results.map(place => ({
                    placeId: place.place_id,
                    name: place.name,
                    vicinity: place.vicinity,
                    rating: place.rating,
                    priceLevel: place.price_level,
                    types: place.types,
                    location: place.geometry.location,
                    photos: place.photos ? place.photos.map(photo => ({
                        reference: photo.photo_reference,
                        width: photo.width,
                        height: photo.height
                    })) : [],
                }));
            }

            return [];
        } catch (error) {
            console.error('Nearby places error:', error);
            throw error;
        }
    }

    // Get place details
    async getPlaceDetails(placeId) {
        try {
            const response = await axios.get('https://maps.googleapis.com/maps/api/place/details/json', {
                params: {
                    place_id: placeId,
                    fields: 'name,formatted_address,geometry,rating,formatted_phone_number,website,opening_hours,reviews',
                    key: this.apiKey,
                }
            });

            if (response.data.status === 'OK') {
                return response.data.result;
            }

            throw new Error('Place details not found');
        } catch (error) {
            console.error('Place details error:', error);
            throw error;
        }
    }

    // Calculate distance between two points
    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Radius of the Earth in kilometers
        const dLat = this.toRad(lat2 - lat1);
        const dLng = this.toRad(lng2 - lng1);
        
        const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
        
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const distance = R * c;
        
        return distance; // Distance in kilometers
    }

    toRad(deg) {
        return deg * (Math.PI / 180);
    }
}

export const geocodeService = new GeocodeService();
export default GeocodeService;