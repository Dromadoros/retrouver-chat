import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { ChatPerdu } from '../types';

interface Props {
  annonce: ChatPerdu;
  onPress: () => void;
}

export default function AnnonceCard({ annonce, onPress }: Props) {
  const formatDate = (date: Date): string => {
    const maintenant = new Date();
    const diffTime = maintenant.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Aujourd'hui";
    } else if (diffDays === 1) {
      return 'Hier';
    } else if (diffDays < 7) {
      return `Il y a ${diffDays} jours`;
    } else {
      return date.toLocaleDateString('fr-FR');
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardContent}>
        {/* Photo ou placeholder */}
        <View style={styles.imageContainer}>
          {annonce.photos && annonce.photos.length > 0 ? (
            <Image 
              source={{ uri: annonce.photos[0] }} 
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>🐱</Text>
            </View>
          )}
          
          {/* Badge statut */}
          <View style={[
            styles.statutBadge,
            { backgroundColor: annonce.statut === 'perdu' ? '#e74c3c' : '#27ae60' }
          ]}>
            <Text style={styles.statutText}>
              {annonce.statut === 'perdu' ? 'PERDU' : 'RETROUVÉ'}
            </Text>
          </View>
        </View>

        {/* Informations */}
        <View style={styles.infoContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.nom} numberOfLines={1}>
              {annonce.nom}
            </Text>
            <Text style={styles.date}>
              {formatDate(annonce.dateDisparition)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.details} numberOfLines={1}>
              {annonce.race && `${annonce.race} • `}
              {annonce.couleur} • {annonce.taille}
            </Text>
          </View>

          <View style={styles.lieuRow}>
            <Text style={styles.lieu} numberOfLines={1}>
              📍 {annonce.lieuDisparition.adresse}
            </Text>
          </View>

          {annonce.description && (
            <Text style={styles.description} numberOfLines={2}>
              {annonce.description}
            </Text>
          )}

          <View style={styles.footerRow}>
            <Text style={styles.contact}>
              Contact: {annonce.contact.nom}
            </Text>
            <Text style={styles.voirPlus}>Voir plus →</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
  },
  imageContainer: {
    width: 120,
    height: 120,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 30,
    opacity: 0.5,
  },
  statutBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statutText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  infoContainer: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 8,
  },
  date: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  detailRow: {
    marginBottom: 4,
  },
  details: {
    fontSize: 14,
    color: '#34495e',
  },
  lieuRow: {
    marginBottom: 6,
  },
  lieu: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  description: {
    fontSize: 13,
    color: '#5d6d7e',
    lineHeight: 18,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contact: {
    fontSize: 11,
    color: '#95a5a6',
  },
  voirPlus: {
    fontSize: 12,
    color: '#3498db',
    fontWeight: '600',
  },
});
