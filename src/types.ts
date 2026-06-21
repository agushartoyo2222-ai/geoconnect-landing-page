export interface GeoLink {
  id: string;
  title: string;
  description: string;
  iconName: string;
  url: string;
  category: string;
  previewTitle: string;
  previewContent: string;
}

export type TransformationType = 'translation' | 'reflection' | 'rotation' | 'dilation';

export interface TransformationParams {
  translationX: number;
  translationY: number;
  reflectionAxis: 'x' | 'y' | 'y=x' | 'y=-x';
  rotationAngle: number;
  dilationScale: number;
  dilationCenterX: number;
  dilationCenterY: number;
}

export interface TeacherContact {
  name: string;
  school: string;
  phone: string;
  email: string;
  instagram: string;
}
