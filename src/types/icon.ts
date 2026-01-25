export enum IconStyle {
  REGULAR = 'Regular',
  SOLID = 'Solid',
  LIGHT = 'Light',
  DUOTONE = 'Duotone'
}

export interface IconSettings {
  prompt: string;
  style: IconStyle;
  size: number;
  color: string;
  count: number;
}

export interface GeneratedIcon {
  id: string;
  name: string;
  svgContent: string;
}
