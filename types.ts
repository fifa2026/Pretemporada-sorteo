
export interface Team {
  id: string;
  name: string;
  flagCode: string;
}

export interface DrawResult {
  playOff1: [Team, Team];
  playOff2: [Team, Team];
  directQuarterFinalists: Team[];
}

export enum DrawStatus {
  IDLE = 'IDLE',
  PICKING = 'PICKING',
  COMPLETED = 'COMPLETED'
}
