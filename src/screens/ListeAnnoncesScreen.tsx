import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { ChatPerdu, Filtre } from '../types';
import { StorageService } from '../services/StorageService';

export default function ListeAnnoncesScreen({ navigation }: any) {
  const [annonces, setAnnonces] = useState<ChatPerdu[]>([]);
  const [annoncesFiltrees, setAnnoncesFiltrees] = useState<ChatPerdu[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filtre, setFiltre] = useState<Filtre>({});

  useEffect(() => {
    chargerAnnonces();
  }, []);

  useEffect(() => {
    filtrerAnnonces();
  }, [annonces, filtre]);

  const chargerAnnonces = async () => {
    try {
      const annoncesChargees = await StorageService.chargerAnnonces();
      const annoncesActives = annoncesChargees.filter(a => a.statut === 'perdu');
      setAnnonces(annoncesActives);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const filtrerAnnonces = async () => {
    try {
      const annoncesFiltrees = await StorageService.filtrerAnnonces(filtre);
      setAnnoncesFiltrees(annoncesFiltrees);
    } catch (error) {
      console.error('Erreur lors du filtrage:', error);
      setAnnoncesFiltrees(annonces);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    chargerAnnonces();
  };

  const ouvrirDetailAnnonce = (annonce: ChatPerdu) => {
    navigation.navigate('DetailAnnonce', { annonce });
  };

  const ouvrirFiltres = () => {
    navigation.navigate('Filtres', { 
      filtreActuel: filtre,
      onFiltreChange: setFiltre 
    });
  };

  const renderAnnonce = ({ item }: { item: ChatPerdu }) => (
    <TouchableOpacity
      style={styles.annonceCard}
      onPress={() => ouvrirDetailAnnonce(item)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.nomChat}>{item.nom}</Text>
        <Text style={styles.dateDisparition}>
          {item.dateDisparition.toLocaleDateString('fr-FR')}
        </Text>
      </View>
      
      <View style={styles.cardBody}>
        <Text style={styles.description} numberOfLines={2}>
          {item.race && `${item.race} - `}
          {item.couleur} - {item.taille}
        </Text>
        <Text style={styles.lieu} numberOfLines={1}>
          📍 {item.lieuDisparition.adresse}
        </Text>
      </View>
      
      <View style={styles.cardFooter}>
        <Text style={styles.contact}>
          Contact: {item.contact.nom}
        </Text>
        <Text style={styles.voirPlus}>Voir plus →</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color="#e74c3c" />
        <Text style={styles.loadingText}>Chargement des annonces...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {annoncesFiltrees.length} chat{annoncesFiltrees.length > 1 ? 's' : ''} perdu{annoncesFiltrees.length > 1 ? 's' : ''}
        </Text>
        <TouchableOpacity style={styles.filtreButton} onPress={ouvrirFiltres}>
          <Text style={styles.filtreButtonText}>🔍 Filtres</Text>
        </TouchableOpacity>
      </View>

      {annoncesFiltrees.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Aucune annonce trouvée</Text>
          <Text style={styles.emptySubText}>
            {annonces.length === 0 
              ? 'Aucun chat perdu pour le moment'
              : 'Essayez de modifier vos filtres'
            }
          </Text>
        </View>
      ) : (
        <FlatList
          data={annoncesFiltrees}
          renderItem={renderAnnonce}
          keyExtractor={(item) => item.id}
          style={styles.list}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        />
      )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  filtreButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  filtreButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  annonceCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  nomChat: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  dateDisparition: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  cardBody: {
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#2c3e50',
    marginBottom: 4,
  },
  lieu: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contact: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  voirPlus: {
    fontSize: 12,
    color: '#3498db',
    fontWeight: '600',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#7f8c8d',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
});
