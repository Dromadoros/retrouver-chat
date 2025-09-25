import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { ChatPerdu } from '../types';
import { StorageService } from '../services/StorageService';

export default function CarteScreen({ navigation }: any) {
  const [annonces, setAnnonces] = useState<ChatPerdu[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    chargerDonnees();
  }, []);

  const chargerDonnees = async () => {
    try {
      const annoncesChargees = await StorageService.chargerAnnonces();
      const annoncesActives = annoncesChargees.filter(a => a.statut === 'perdu');
      setAnnonces(annoncesActives);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#e74c3c" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.webMapContainer}>
        <Text style={styles.webMapTitle}>Carte des chats perdus</Text>
        <Text style={styles.webMapSubtitle}>
          {annonces.length} chat{annonces.length > 1 ? 's' : ''} perdu{annonces.length > 1 ? 's' : ''}
        </Text>
        
        <Text style={styles.webNotice}>
          La carte interactive n'est disponible que sur mobile.{'\n'}
          Utilisez l'onglet "Liste" pour voir toutes les annonces.
        </Text>

        <View style={styles.annoncesList}>
          {annonces.slice(0, 5).map((annonce, index) => (
            <TouchableOpacity
              key={annonce.id}
              style={styles.annonceItem}
              onPress={() => navigation.navigate('DetailAnnonce', { annonce })}
            >
              <Text style={styles.annonceNom}>{annonce.nom}</Text>
              <Text style={styles.annonceLieu}>📍 {annonce.lieuDisparition.adresse}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {annonces.length > 5 && (
          <TouchableOpacity
            style={styles.voirToutButton}
            onPress={() => navigation.navigate('Liste')}
          >
            <Text style={styles.voirToutText}>Voir toutes les annonces</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  webMapContainer: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  webMapTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 8,
  },
  webMapSubtitle: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 20,
  },
  webNotice: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  annoncesList: {
    width: '100%',
    maxWidth: 400,
  },
  annonceItem: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  annonceNom: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  annonceLieu: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  voirToutButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 20,
  },
  voirToutText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
