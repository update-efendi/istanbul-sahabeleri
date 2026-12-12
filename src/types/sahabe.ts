export type District = 'Eyüpsultan' | 'Fatih' | 'Beyoğlu';

export type TombStatus = 'kabir' | 'makam' | 'rivayet';

export type HadithRelation = 'ravi' | 'ilgili';

export interface HadithNarration {
  relation: HadithRelation;
  topic: string;
  text: string;
  source: string;
}

export interface PlaceCoordinate {
  name: string;
  region?: string;
  lat: number;
  lng: number;
  note?: string;
}

export interface TombLocation {
  address: string;
  neighborhood: string;
  mosqueOrComplex?: string;
  lat: number;
  lng: number;
  visitingNote?: string;
}

export interface SourceReference {
  title: string;
  detail?: string;
  url?: string;
}

export interface TombPhoto {
  src: string;
  alt: string;
  caption: string;
  attribution: string;
  sourceUrl: string;
}

export interface TombTimelineItem {
  period: string;
  event: string;
}

export interface TombInscription {
  title: string;
  lines: string[];
  attribution?: string;
}

export interface TombHistory {
  summary: string[];
  timeline?: TombTimelineItem[];
  inscriptions?: TombInscription[];
}

export interface SahabeEntry {
  id: string;
  name: string;
  shortName: string;
  titleOrKunye?: string;
  district: District;
  status: TombStatus;
  statusLabel: string;
  statusNote: string;
  birthYear?: string;
  deathYear?: string;
  routeOrder: number;
  shortSummary: string;
  biography: string[];
  conversionToIslam: string[];
  memoriesAndLegends: string[];
  hadithSection: {
    totalInSources?: string;
    overview: string;
    hadithSearchTerm?: string;
    narrations: HadithNarration[];
  };
  birthplace: PlaceCoordinate;
  tombLocation: TombLocation;
  tombPhoto?: TombPhoto;
  tombHistory: TombHistory;
  sources: SourceReference[];
  coordinateNote?: string;
}
