export type Dinosaur = {
  id: number;
  name: string;
  type: string;
  weight: 5200;
  speed: 11;
  danger: 2;
};

export type Enclosure = {
  id: number;
  name: string;
  capacity: number;
  level: number;
  dinosaurs: Dinosaur[];
};
