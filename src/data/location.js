// Sri Padmavati Restaurant location
// Source: https://www.google.com/maps/place/Sri+Padmavati+Restaurant/@12.2311632,79.0771618,17z/data=!3m1!4b1!4m6!3m5!1s0x3bacc100efea1cff:0xbe22968845f52780!8m2!3d12.231158!4d79.0797367!16s%2Fg%2F11_06159nh
export const RESTAURANT_LOCATION = {
  name: 'Sri Padmavati Restaurant',
  latitude: 12.231158,
  longitude: 79.0797367,
};

const coordinates = `${RESTAURANT_LOCATION.latitude},${RESTAURANT_LOCATION.longitude}`;

// Opens Google Maps directions from the visitor's location to the restaurant.
export const MAP_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coordinates)}&travelmode=driving`;

// Shows the exact restaurant pin in the embedded map.
export const MAP_EMBED_URL =
  `https://maps.google.com/maps?q=${encodeURIComponent(coordinates)}&z=17&output=embed`;

// Google Maps place page — used for live Google reviews (read & write).
export const GOOGLE_PLACE_URL =
  'https://www.google.com/maps/place/Sri+Padmavati+Restaurant/@12.2311632,79.0771618,17z/data=!3m1!4b1!4m6!3m5!1s0x3bacc100efea1cff:0xbe22968845f52780!8m2!3d12.231158!4d79.0797367!16s%2Fg%2F11_06159nh';
