import * as Location from 'expo-location';
import { Position } from '../types';

export class LocationService {
  static async demanderPermission(): Promise<boolean> {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
        return backgroundStatus === 'granted';
      }
      return true;
    } catch (error) {
      console.error('Erreur lors de la demande de permission:', error);
      return false;
    }
  }

  static async obtenirPositionActuelle(): Promise<Position | null> {
    try {
      const permissionAccordee = await this.demanderPermission();
      if (!permissionAccordee) {
        throw new Error('Permission de géolocalisation refusée');
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
    } catch (error) {
      console.error('Erreur lors de l\'obtention de la position:', error);
      return null;
    }
  }

  static async obtenirAdresseDepuisPosition(position: Position): Promise<string | null> {
    try {
      const result = await Location.reverseGeocodeAsync({
        latitude: position.latitude,
        longitude: position.longitude,
      });

      if (result.length > 0) {
        const address = result[0];
        const parts = [
          address.streetNumber,
          address.street,
          address.city,
          address.postalCode,
        ].filter(Boolean);
        
        return parts.join(', ');
      }
      return null;
    } catch (error) {
      console.error('Erreur lors du géocodage inverse:', error);
      return null;
    }
  }
}
