import type { HouseId } from '../types';

export type HouseMeta = {
  id: HouseId;
  title: string;
  hint: string;
  lockedHint: string;
};

export const HOUSES: HouseMeta[] = [
  {
    id: 'minecraft',
    title: 'Блочный мир',
    hint: 'Мир кубов и честный крафт',
    lockedHint: '',
  },
  {
    id: 'hockey',
    title: 'Ледовая арена',
    hint: 'Шайба, лёд и точный глаз',
    lockedHint: '',
  },
  {
    id: 'school',
    title: 'Школа секретных знаний',
    hint: 'Пять предметов без шпаргалок',
    lockedHint: '',
  },
  {
    id: 'secret',
    title: 'Секретный дом',
    hint: 'Здесь легко пропустить самое важное',
    lockedHint: 'Сначала три награды',
  },
];
