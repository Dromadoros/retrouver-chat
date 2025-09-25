export interface Position {
  latitude: number;
  longitude: number;
}

export interface ChatPerdu {
  id: string;
  nom: string;
  description: string;
  photos: string[];
  race?: string;
  couleur: string;
  taille: 'petit' | 'moyen' | 'grand';
  particularites?: string;
  dateDisparition: Date;
  lieuDisparition: {
    adresse: string;
    latitude: number;
    longitude: number;
  };
  proprietaire: {
    nom: string;
    telephone: string;
    email: string;
  };
  infosComplementaires?: string;
  statut: 'perdu' | 'retrouve';
  dateCreation: Date;
  qrCodeUrl?: string;
}

export interface Filtre {
  distance?: number;
  couleur?: string;
  race?: string;
  taille?: 'petit' | 'moyen' | 'grand';
  dateDepuis?: Date;
}

export type RootStackParamList = {
  HomeTabs: undefined;
  DetailAnnonce: { annonceId: string };
  CreerAnnonce: undefined;
  AfficheGenere: { annonceId: string };
};

export type TabParamList = {
  Carte: undefined;
  Liste: undefined;
  MesAnnonces: undefined;
  Profil: undefined;
};
