export type CelebrationType = 'snowflakes' | 'balloons' | null;

export interface SnowflakeParticle {
  id: string;
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  scale: number;
}

export interface BalloonParticle {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  speedY: number;
  speedX: number;
  swaySpeed: number;
  swayAmplitude: number;
  swayTime: number;
  color: string;
  opacity: number;
  stringLength: number;
  stringWaveSpeed: number;
}
