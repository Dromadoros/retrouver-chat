import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import CarteScreen from '../screens/CarteScreen';
import ListeAnnoncesScreen from '../screens/ListeAnnoncesScreen';
import CreerAnnonceScreen from '../screens/CreerAnnonceScreen';
import DetailAnnonceScreen from '../screens/DetailAnnonceScreen';
import FiltresScreen from '../screens/FiltresScreen';
import { RootStackParamList, TabParamList } from '../types';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Accueil') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Carte') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'Liste') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Créer') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else {
            iconName = 'ellipse-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#e74c3c',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          height: 60,
          paddingBottom: 5,
          paddingTop: 5,
        },
        headerStyle: {
          backgroundColor: '#e74c3c',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Accueil" 
        component={HomeScreen} 
        options={{ title: 'Chats Perdus' }}
      />
      <Tab.Screen 
        name="Carte" 
        component={CarteScreen}
        options={{ title: 'Carte' }}
      />
      <Tab.Screen 
        name="Liste" 
        component={ListeAnnoncesScreen}
        options={{ title: 'Annonces' }}
      />
      <Tab.Screen 
        name="Créer" 
        component={CreerAnnonceScreen}
        options={{ title: 'Créer annonce' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#e74c3c" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#e74c3c',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen
          name="HomeTabs"
          component={HomeTabs}
          options={{
            headerShown: false
          }}
        />
        <Stack.Screen
          name="DetailAnnonce"
          component={DetailAnnonceScreen}
          options={{
            title: 'Détail de l\'annonce'
          }}
        />
        <Stack.Screen
          name="Filtres"
          component={FiltresScreen}
          options={{
            title: 'Filtres de recherche',
            presentation: 'modal'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
