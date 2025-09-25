import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  Linking,
} from 'react-native';
import { ChatPerdu } from '../types';
import { PDFService } from '../services/PDFService';
import { StorageService } from '../services/StorageService';

interface Props {
  route: {
    params: {
      annonce: ChatPerdu;
    };
  };
  navigation: any;
}

export default function DetailAnnonceScreen({ route, navigation }: Props) {
  const { annonce } = route.params;
  const [loading, setLoading] = useState(false);

  const genererPDF = async () => {
    try {
      setLoading(true);
      const pdfUri = await PDFService.genererPDFAnnonce(annonce);
      Alert.alert(
        'PDF généré',
        'Que souhaitez-vous faire ?',
        [
          { text: 'Partager', onPress: () => PDFService.partagerPDF(pdfUri) },
          { text: 'Imprimer', onPress: () => PDFService.imprimerPDF(pdfUri) },
          { text: 'Annuler', style: 'cancel' },
        ]
      );
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de générer le PDF');
    } finally {
      setLoading(false);
    }
  };

  const appelContact = () => {
    const url = `tel:${annonce.contact.telephone}`;
    Linking.openURL(url);
  };

  const envoyerEmail = () => {
    if (annonce.contact.email) {
      const url = `mailto:${annonce.contact.email}?subject=À propos de ${annonce.nom}`;
      Linking.openURL(url);
    }
  };

  const marquerCommeRetrouve = () => {
    Alert.alert(
      'Confirmer',
      'Marquer ce chat comme retrouvé ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: async () => {
            try {
              const annonceModifiee = { ...annonce, statut: 'retrouve' as const };
              await StorageService.modifierAnnonce(annonce.id, annonceModifiee);
              Alert.alert('Succès', 'Chat marqué comme retrouvé !', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de modifier l\'annonce');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Photos */}
      {annonce.photos && annonce.photos.length > 0 && (
        <ScrollView horizontal style={styles.photosContainer}>
          {annonce.photos.map((photo, index) => (
            <Image key={index} source={{ uri: photo }} style={styles.photo} />
          ))}
        </ScrollView>
      )}

      {/* Informations principales */}
      <View style={styles.section}>
        <Text style={styles.nom}>{annonce.nom}</Text>
        <Text style={styles.statut}>
          {annonce.statut === 'perdu' ? '🔴 PERDU' : '🟢 RETROUVÉ'}
        </Text>
      </View>

      {/* Détails */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Détails</Text>
        
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Race:</Text>
          <Text style={styles.detailValue}>{annonce.race || 'Non spécifié'}</Text>
        </View>
        
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Couleur:</Text>
          <Text style={styles.detailValue}>{annonce.couleur}</Text>
        </View>
        
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Taille:</Text>
          <Text style={styles.detailValue}>{annonce.taille}</Text>
        </View>
        
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Disparu le:</Text>
          <Text style={styles.detailValue}>
            {annonce.dateDisparition.toLocaleDateString('fr-FR')}
          </Text>
        </View>
        
        <View style={styles.detail}>
          <Text style={styles.detailLabel}>Lieu:</Text>
          <Text style={styles.detailValue}>{annonce.lieuDisparition.adresse}</Text>
        </View>
      </View>

      {/* Description */}
      {annonce.description && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{annonce.description}</Text>
        </View>
      )}

      {/* Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{annonce.contact.nom}</Text>
          
          <TouchableOpacity style={styles.contactButton} onPress={appelContact}>
            <Text style={styles.contactButtonText}>
              📞 Appeler: {annonce.contact.telephone}
            </Text>
          </TouchableOpacity>
          
          {annonce.contact.email && (
            <TouchableOpacity style={styles.contactButton} onPress={envoyerEmail}>
              <Text style={styles.contactButtonText}>
                ✉️ Email: {annonce.contact.email}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={genererPDF}
          disabled={loading}
        >
          <Text style={styles.actionButtonText}>
            {loading ? 'Génération...' : '📄 Générer PDF'}
          </Text>
        </TouchableOpacity>

        {annonce.statut === 'perdu' && (
          <TouchableOpacity style={styles.foundButton} onPress={marquerCommeRetrouve}>
            <Text style={styles.foundButtonText}>✅ Marquer comme retrouvé</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  photosContainer: {
    height: 200,
    backgroundColor: 'white',
  },
  photo: {
    width: 200,
    height: 200,
    marginRight: 8,
  },
  section: {
    backgroundColor: 'white',
    marginVertical: 8,
    padding: 16,
  },
  nom: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
  },
  statut: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 12,
  },
  detail: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  detailLabel: {
    fontWeight: '600',
    width: 100,
    color: '#7f8c8d',
  },
  detailValue: {
    flex: 1,
    color: '#2c3e50',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#2c3e50',
  },
  contactInfo: {
    alignItems: 'center',
  },
  contactName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  contactButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    width: '100%',
  },
  contactButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  actionsContainer: {
    padding: 16,
  },
  actionButton: {
    backgroundColor: '#9b59b6',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  actionButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  foundButton: {
    backgroundColor: '#27ae60',
    padding: 16,
    borderRadius: 8,
  },
  foundButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
