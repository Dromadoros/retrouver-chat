import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatPerdu, Filtre } from '../types';

const STORAGE_KEY = 'chats_perdus_annonces';

export class StorageService {
  static async sauvegarderAnnonces(annonces: ChatPerdu[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(annonces);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  }

  static async chargerAnnonces(): Promise<ChatPerdu[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      if (jsonValue) {
        const annonces = JSON.parse(jsonValue);
        return annonces.map((annonce: any) => ({
          ...annonce,
          dateDisparition: new Date(annonce.dateDisparition),
          dateCreation: new Date(annonce.dateCreation),
        }));
      }
      return [];
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
      return [];
    }
  }

  static async ajouterAnnonce(annonce: ChatPerdu): Promise<void> {
    try {
      const annonces = await this.chargerAnnonces();
      annonces.push(annonce);
      await this.sauvegarderAnnonces(annonces);
    } catch (error) {
      console.error('Erreur lors de l\'ajout:', error);
      throw error;
    }
  }

  static async modifierAnnonce(annonceId: string, modifications: Partial<ChatPerdu>): Promise<void> {
    try {
      const annonces = await this.chargerAnnonces();
      const index = annonces.findIndex(a => a.id === annonceId);
      if (index !== -1) {
        annonces[index] = { ...annonces[index], ...modifications };
        await this.sauvegarderAnnonces(annonces);
      }
    } catch (error) {
      console.error('Erreur lors de la modification:', error);
      throw error;
    }
  }

  static async supprimerAnnonce(annonceId: string): Promise<void> {
    try {
      const annonces = await this.chargerAnnonces();
      const annoncesFiltrees = annonces.filter(a => a.id !== annonceId);
      await this.sauvegarderAnnonces(annoncesFiltrees);
    } catch (error) {
      console.error('Erreur lors de la suppression:', error);
      throw error;
    }
  }

  static async obtenirAnnonce(annonceId: string): Promise<ChatPerdu | null> {
    try {
      const annonces = await this.chargerAnnonces();
      return annonces.find(a => a.id === annonceId) || null;
    } catch (error) {
      console.error('Erreur lors de la récupération:', error);
      return null;
    }
  }

  static async filtrerAnnonces(filtre: Filtre, positionActuelle?: { latitude: number; longitude: number }): Promise<ChatPerdu[]> {
    try {
      let annonces = await this.chargerAnnonces();
      annonces = annonces.filter(a => a.statut === 'perdu');

      if (filtre.couleur) {
        annonces = annonces.filter(a => 
          a.couleur.toLowerCase().includes(filtre.couleur!.toLowerCase())
        );
      }

      if (filtre.race) {
        annonces = annonces.filter(a => 
          a.race?.toLowerCase().includes(filtre.race!.toLowerCase())
        );
      }

      if (filtre.taille) {
        annonces = annonces.filter(a => a.taille === filtre.taille);
      }

      if (filtre.dateDepuis) {
        annonces = annonces.filter(a => a.dateDisparition >= filtre.dateDepuis!);
      }

      if (filtre.distance && positionActuelle) {
        annonces = annonces.filter(a => {
          const distance = this.calculerDistance(
            positionActuelle.latitude,
            positionActuelle.longitude,
            a.lieuDisparition.latitude,
            a.lieuDisparition.longitude
          );
          return distance <= filtre.distance!;
        });
      }

      return annonces;
    } catch (error) {
      console.error('Erreur lors du filtrage:', error);
      return [];
    }
  }

  private static calculerDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
}