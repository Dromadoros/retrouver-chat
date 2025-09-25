import React, { useState } from 'react';
import FiltreComponent from '../components/FiltreComponent';

interface Props {
  route: {
    params: {
      filtreActuel: any;
      onFiltreChange: (filtre: any) => void;
    };
  };
  navigation: any;
}

export default function FiltresScreen({ route, navigation }: Props) {
  const { filtreActuel, onFiltreChange } = route.params;

  const handleAppliquer = (filtre: any) => {
    onFiltreChange(filtre);
    navigation.goBack();
  };

  const handleFermer = () => {
    navigation.goBack();
  };

  return (
    <FiltreComponent
      filtreInitial={filtreActuel}
      onAppliquer={handleAppliquer}
      onFermer={handleFermer}
    />
  );
}
