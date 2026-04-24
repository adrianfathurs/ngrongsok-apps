/**
 * Converts latitude and longitude to PostGIS POINT format
 *
 * @param lat - Latitude coordinate
 * @param lng - Longitude coordinate
 * @returns PostGIS POINT string in format: POINT(lng lat)
 *
 * @example
 * convertLatLngToPoint(-6.2088, 106.8456) // Returns: "POINT(106.8456 -6.2088)"
 */
export function convertLatLngToPoint(lat: number, lng: number): string {
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    throw new Error('Latitude and longitude must be numbers');
  }

  if (lat < -90 || lat > 90) {
    throw new Error('Latitude must be between -90 and 90');
  }

  if (lng < -180 || lng > 180) {
    throw new Error('Longitude must be between -180 and 180');
  }

  return `POINT(${lng} ${lat})`;
}

/**
 * Validates if a coordinate is valid
 *
 * @param lat - Latitude coordinate
 * @param lng - Longitude coordinate
 * @returns true if valid, false otherwise
 */
export function isValidCoordinate(lat: number, lng: number): boolean {
  return (
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180
  );
}
