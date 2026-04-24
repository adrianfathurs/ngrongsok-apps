"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertLatLngToPoint = convertLatLngToPoint;
exports.isValidCoordinate = isValidCoordinate;
function convertLatLngToPoint(lat, lng) {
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
function isValidCoordinate(lat, lng) {
    return (typeof lat === 'number' &&
        typeof lng === 'number' &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180);
}
//# sourceMappingURL=geo.utils.js.map