import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { ChatPerdu } from '../types';
import { StorageService } from '../services/StorageService';
import { LocationService } from '../services/LocationService';

export default function CarteScreen({ navigation }: any) {
  const [annonces, setAnnonces] = useState<ChatPerdu[]>([]);
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState({
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    chargerDonnees();
    obtenirPositionActuelle();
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

  const obtenirPositionActuelle = async () => {
    try {
      const position = await LocationService.obtenirPositionActuelle();
      if (position) {
        setRegion(prev => ({
          ...prev,
          latitude: position.latitude,
          longitude: position.longitude,
        }));
      }
    } catch (error) {
      console.error('Erreur de géolocalisation:', error);
    }
  };

  const ouvrirDetailAnnonce = (annonce: ChatPerdu) => {
    navigation.navigate('DetailAnnonce', { annonce });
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
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {annonces.map((annonce) => (
          <Marker
            key={annonce.id}
            coordinate={{
              latitude: annonce.lieuDisparition.latitude,
              longitude: annonce.lieuDisparition.longitude,
            }}
            title={annonce.nom}
            description={`Disparu le ${annonce.dateDisparition.toLocaleDateString('fr-FR')}`}
            onCalloutPress={() => ouvrirDetailAnnonce(annonce)}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: {
    flex: 1,
  },
});
