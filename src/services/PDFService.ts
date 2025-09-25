import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import QRCode from 'react-native-qrcode-svg';
import { ChatPerdu } from '../types';

export class PDFService {
  static async genererPDFAnnonce(annonce: ChatPerdu): Promise<string> {
    const qrCodeData = JSON.stringify({
      type: 'chat_perdu',
      id: annonce.id,
      nom: annonce.nom
    });

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; background: #e74c3c; color: white; padding: 20px; }
        .content { padding: 20px; }
        .photo { max-width: 300px; height: auto; border: 2px solid #ccc; }
        .info { margin: 10px 0; }
        .contact { background: #f8f9fa; padding: 15px; border-radius: 5px; }
        .footer { text-align: center; margin-top: 30px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>CHAT PERDU</h1>
        <h2>${annonce.nom.toUpperCase()}</h2>
    </div>
    
    <div class="content">
        ${annonce.photos && annonce.photos.length > 0 ? 
            `<img src="${annonce.photos[0]}" class="photo" alt="Photo de ${annonce.nom}">` : 
            '<div style="width: 300px; height: 200px; border: 2px dashed #ccc; display: flex; align-items: center; justify-content: center;">Pas de photo</div>'
        }
        
        <div class="info">
            <strong>Nom:</strong> ${annonce.nom}
        </div>
        <div class="info">
            <strong>Race:</strong> ${annonce.race || 'Non spécifié'}
        </div>
        <div class="info">
            <strong>Couleur:</strong> ${annonce.couleur}
        </div>
        <div class="info">
            <strong>Taille:</strong> ${annonce.taille}
        </div>
        <div class="info">
            <strong>Disparu le:</strong> ${annonce.dateDisparition.toLocaleDateString('fr-FR')}
        </div>
        <div class="info">
            <strong>Lieu:</strong> ${annonce.lieuDisparition.adresse}
        </div>
                    ${annonce.photos && annonce.photos.length > 0 ? `
                <div class="photo-container">
                <img src="${annonce.photos[0]}" alt="Photo de ${annonce.nom}" class="photo" />
                </div>
            ` : ''}
        
        <div class="contact">
            <h3>Contact</h3>
            <div><strong>Nom:</strong> ${annonce.proprietaire.nom}</div>
            <div><strong>Téléphone:</strong> ${annonce.proprietaire.telephone}</div>
            ${annonce.proprietaire.email ? `<div><strong>Email:</strong> ${annonce.proprietaire.email}</div>` : ''}
        </div>
        
        <div class="footer">
            <p>Si vous trouvez ${annonce.nom}, merci de contacter ${annonce.proprietaire.nom}</p>
            <p style="font-size: 12px; color: #666;">
                Généré par l'app Chats Perdus - ${new Date().toLocaleDateString('fr-FR')}
            </p>
        </div>
    </div>
</body>
</html>
    `;

    try {
      const { uri } = await Print.printToFileAsync({
        html: htmlContent,
        base64: false
      });
      
      return uri;
    } catch (error) {
      console.error('Erreur lors de la génération du PDF:', error);
      throw error;
    }
  }

  static async partagerPDF(pdfUri: string): Promise<void> {
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(pdfUri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Partager l\'annonce PDF'
        });
      } else {
        throw new Error('Le partage n\'est pas disponible sur cet appareil');
      }
    } catch (error) {
      console.error('Erreur lors du partage du PDF:', error);
      throw error;
    }
  }

  static async imprimerPDF(pdfUri: string): Promise<void> {
    try {
      await Print.printAsync({
        uri: pdfUri,
      });
    } catch (error) {
      console.error('Erreur lors de l\'impression:', error);
      throw error;
    }
  }
}
