export interface PersonaData {
  gender: string;
  ageRange: string;
  skinTone: string;
  bodyType: string;
  visualStyle: string;
  environment: string;
  expression: string;
  targetAudience: string;
  notes: string;
}

export interface GeneratedImage {
  id: string;
  styleName: string;
  imageUrl: string;
  isLoading: boolean;
  error?: string;
}

export enum GenerationStyle {
  REALISTIC = 'Realista Fotográfico',
  ADVERTISING = 'Publicitário Profissional',
  LIFESTYLE = 'Lifestyle Natural',
  ARTISTIC = 'Criativo/Artístico'
}
