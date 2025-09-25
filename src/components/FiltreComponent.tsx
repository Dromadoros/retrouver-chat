import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Filtre } from '../types';

interface Props {
  filtreInitial: Filtre;
  onAppliquer: (filtre: Filtre) => void;
  onFermer: () => void;
}

export default function FiltreComponent({ filtreInitial, onAppliquer, onFermer }: Props) {
  const [couleur, setCouleur] = useState(filtreInitial.couleur || '');
  const [race, setRace] = useState(filtreInitial.race || '');
  const [taille, setTaille] = useState<'petit' | 'moyen' | 'grand' | ''>(
    filtreInitial.taille || ''
  );
  const [distance, setDistance] = useState(
    filtreInitial.distance ? filtreInitial.distance.toString() : ''
  );
  const [dateDepuis, setDateDepuis] = useState(filtreInitial.dateDepuis || null);
  const [afficherDatePicker, setAfficherDatePicker] = useState(false);

  const reinitialiser = () => {
    setCouleur('');
    setRace('');
    setTaille('');
    setDistance('');
    setDateDepuis(null);
  };

  const appliquerFiltres = () => {
    const nouveauFiltre: Filtre = {};

    if (couleur.trim()) {
      nouveauFiltre.couleur = couleur.trim();
    }

    if (race.trim()) {
      nouveauFiltre.race = race.trim();
    }

    if (taille) {
      nouveauFiltre.taille = taille;
    }

    if (distance && !isNaN(Number(distance))) {
      nouveauFiltre.distance = Number(distance);
    }

    if (dateDepuis) {
      nouveauFiltre.dateDepuis = dateDepuis;
    }

    onAppliquer(nouveauFiltre);
    onFermer();
  };

  const selectionnerDate = (event: any, selectedDate?: Date) => {
    setAfficherDatePicker(false);
    if (selectedDate) {
      setDateDepuis(selectedDate);
    }
  };

  const supprimerDate = () => {
    setDateDepuis(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Filtres de recherche</Text>
        <TouchableOpacity onPress={onFermer} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Couleur du chat</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: noir, blanc, tigré..."
          value={couleur}
          onChangeText={setCouleur}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Race</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: persan, siamois, européen..."
          value={race}
          onChangeText={setRace}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Taille</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={taille}
            onValueChange={(value) => setTaille(value)}
            style={styles.picker}
          >
            <Picker.Item label="Toutes les tailles" value="" />
            <Picker.Item label="Petit" value="petit" />
            <Picker.Item label="Moyen" value="moyen" />
            <Picker.Item label="Grand" value="grand" />
          </Picker>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Distance maximale (km)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 5"
          value={distance}
          onChangeText={setDistance}
          keyboardType="numeric"
        />
        <Text style={styles.helperText}>
          Laissez vide pour rechercher partout
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Disparu depuis le</Text>
        <View style={styles.dateContainer}>
          {dateDepuis ? (
            <View style={styles.dateSelected}>
              <Text style={styles.dateText}>
                {dateDepuis.toLocaleDateString('fr-FR')}
              </Text>
              <TouchableOpacity onPress={supprimerDate} style={styles.removeDateButton}>
                <Text style={styles.removeDateText}>✕</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.dateButton}
              onPress={() => setAfficherDatePicker(true)}
            >
              <Text style={styles.dateButtonText}>Sélectionner une date</Text>
            </TouchableOpacity>
          )}
          
          {dateDepuis && (
            <TouchableOpacity
              style={styles.changeDateButton}
              onPress={() => setAfficherDatePicker(true)}
            >
              <Text style={styles.changeDateButtonText}>Modifier</Text>
            </TouchableOpacity>
          )}
        </View>

        {afficherDatePicker && (
          <DateTimePicker
            value={dateDepuis || new Date()}
            mode="date"
            display="default"
            onChange={selectionnerDate}
            maximumDate={new Date()}
          />
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.resetButton} onPress={reinitialiser}>
          <Text style={styles.resetButtonText}>Réinitialiser</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.applyButton} onPress={appliquerFiltres}>
          <Text style={styles.applyButtonText}>Appliquer</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  picker: {
    height: 50,
  },
  helperText: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 4,
    fontStyle: 'italic',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  dateButton: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  dateButtonText: {
    color: '#2c3e50',
    fontSize: 14,
  },
  dateSelected: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  dateText: {
    color: 'white',
    fontSize: 14,
    marginRight: 8,
  },
  removeDateButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeDateText: {
    color: 'white',
    fontSize: 12,
  },
  changeDateButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  changeDateButtonText: {
    color: 'white',
    fontSize: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#95a5a6',
    padding: 16,
    borderRadius: 8,
  },
  resetButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 8,
  },
  applyButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
