import QRCode from 'react-native-qrcode-svg';
import { ChatPerdu } from '../types';

export class QRCodeService {
  static genererQRCodeData(annonce: ChatPerdu): string {
    const data = {
      type: 'chat_perdu',
      id: annonce.id,
      nom: annonce.nom,
      contact: annonce.contact.telephone,
      description: annonce.description || '',
      lieu: annonce.lieuDisparition.adresse
    };
    
    return JSON.stringify(data);
  }

  static genererURLAnnonce(annonceId: string): string {
    return `https://chats-perdus.app/annonce/${annonceId}`;
  }
}
