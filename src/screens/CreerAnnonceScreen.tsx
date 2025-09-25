import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import * as ImagePicker from 'expo-image-picker';
import { ChatPerdu, Position } from '../types';
import { StorageService } from '../services/StorageService';
import { LocationService } from '../services/LocationService';

export default function CreerAnnonceScreen({ navigation }: any) {
  const [nom, setNom] = useState('');
  const [race, setRace] = useState('');
  const [couleur, setCouleur] = useState('');
  const [taille, setTaille] = useState<'petit' | 'moyen' | 'grand'>('moyen');
  const [description, setDescription] = useState('');
  const [contactNom, setContactNom] = useState('');
  const [contactTelephone, setContactTelephone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [dateDisparition, setDateDisparition] = useState(new Date());
  const [lieuDisparition, setLieuDisparition] = useState<Position | null>(null);
  const [adresseLieu, setAdresseLieu] = useState('');

  const prendrePhoto = async () => {
    try {
      const result = await ImagePicker.requestCameraPermissionsAsync();
      if (!result.granted) {
        Alert.alert('Permission requise', 'L\'accès à la caméra est nécessaire');
        return;
      }

      const imageResult = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!imageResult.canceled) {
        setPhotos([...photos, imageResult.assets[0].uri]);
      }
    } catch (error) {
      console.error('Erreur lors de la prise de photo:', error);
    }
  };

  const choisirPhoto = async () => {
    try {
      const result = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!result.granted) {
        Alert.alert('Permission requise', 'L\'accès à la galerie est nécessaire');
        return;
      }

      const imageResult = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!imageResult.canceled) {
        setPhotos([...photos, imageResult.assets[0].uri]);
      }
    } catch (error) {
      console.error('Erreur lors du choix de photo:', error);
    }
  };

  const obtenirPositionActuelle = async () => {
    try {
      const position = await LocationService.obtenirPositionActuelle();
      if (position) {
        setLieuDisparition(position);
        const adresse = await LocationService.obtenirAdresseDepuisPosition(position);
        if (adresse) {
          setAdresseLieu(adresse);
        }
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible d\'obtenir la position actuelle');
    }
  };

  const validerFormulaire = (): boolean => {
    if (!nom.trim()) {
      Alert.alert('Erreur', 'Le nom du chat est obligatoire');
      return false;
    }
    if (!couleur.trim()) {
      Alert.alert('Erreur', 'La couleur est obligatoire');
      return false;
    }
    if (!contactNom.trim()) {
      Alert.alert('Erreur', 'Votre nom est obligatoire');
      return false;
    }
    if (!contactTelephone.trim()) {
      Alert.alert('Erreur', 'Votre numéro de téléphone est obligatoire');
      return false;
    }
    if (!lieuDisparition) {
      Alert.alert('Erreur', 'Le lieu de disparition est obligatoire');
      return false;
    }
    return true;
  };

  const creerAnnonce = async () => {
    if (!validerFormulaire()) {
      return;
    }

    try {
      const nouvelleAnnonce: ChatPerdu = {
        id: Date.now().toString(),
        nom: nom.trim(),
        race: race.trim() || undefined,
        couleur: couleur.trim(),
        taille,
        description: description.trim() || undefined,
        photos,
        dateDisparition,
        dateCreation: new Date(),
        lieuDisparition: {
          ...lieuDisparition!,
          adresse: adresseLieu || 'Adresse non disponible',
        },
        contact: {
          nom: contactNom.trim(),
          telephone: contactTelephone.trim(),
          email: contactEmail.trim() || undefined,
        },
        statut: 'perdu',
      };

      await StorageService.ajouterAnnonce(nouvelleAnnonce);
      Alert.alert('Succès', 'Annonce créée avec succès', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de créer l\'annonce');
      console.error(error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Informations du chat</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Nom du chat *"
          value={nom}
          onChangeText={setNom}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Race (optionnel)"
          value={race}
          onChangeText={setRace}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Couleur *"
          value={couleur}
          onChangeText={setCouleur}
        />
        
        <View style={styles.pickerContainer}>
          <Text style={styles.label}>Taille:</Text>
          <Picker
            selectedValue={taille}
            onValueChange={(value) => setTaille(value)}
            style={styles.picker}
          >
            <Picker.Item label="Petit" value="petit" />
            <Picker.Item label="Moyen" value="moyen" />
            <Picker.Item label="Grand" value="grand" />
          </Picker>
        </View>
        
        <TextInput
          style={styles.textArea}
          placeholder="Description (optionnel)"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Photos</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={prendrePhoto}>
            <Text style={styles.buttonText}>Prendre photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={choisirPhoto}>
            <Text style={styles.buttonText}>Choisir photo</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.photosContainer}>
          {photos.map((photo, index) => (
            <Image key={index} source={{ uri: photo }} style={styles.photo} />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Lieu de disparition</Text>
        <TouchableOpacity style={styles.button} onPress={obtenirPositionActuelle}>
          <Text style={styles.buttonText}>Utiliser ma position actuelle</Text>
        </TouchableOpacity>
        
        <TextInput
          style={styles.input}
          placeholder="Adresse"
          value={adresseLieu}
          onChangeText={setAdresseLieu}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Votre nom *"
          value={contactNom}
          onChangeText={setContactNom}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Téléphone *"
          value={contactTelephone}
          onChangeText={setContactTelephone}
          keyboardType="phone-pad"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Email (optionnel)"
          value={contactEmail}
          onChangeText={setContactEmail}
          keyboardType="email-address"
        />
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={creerAnnonce}>
        <Text style={styles.submitButtonText}>Créer l'annonce</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  section: {
    backgroundColor: 'white',
    marginBottom: 16,
    padding: 16,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#e74c3c',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
  },
  textArea: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  picker: {
    height: 50,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    flex: 0.48,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
  photosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  submitButton: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
    marginBottom: 32,
  },
  submitButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
