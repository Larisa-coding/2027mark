import type { Question } from '../types';

/**
 * 2026-27 season facts, checked 9 Dec 2026. Not invented.
 * Connor McDavid, Edmonton Oilers, 97 — records.nhl.com/edm roster and Hockey-Reference 2026-27 Oilers roster.
 * Sidney Crosby, Pittsburgh Penguins, 87 — nhl.com/penguins/roster.
 * Auston Matthews, Toronto Maple Leafs, 34 — nhl.com/mapleleafs/roster.
 * Nathan MacKinnon, Colorado Avalanche, 29 — nhl.com/avalanche/roster.
 * Cale Makar, Colorado Avalanche, 8 — nhl.com/avalanche/roster.
 */

export type PlayerAsk = 'name' | 'team' | 'number';

export type PlayerCard = {
  id: string;
  name: string;
  team: string;
  number: number;
  ask: PlayerAsk;
  question: Question;
};

const option = (id: string, text: string) => ({ id, text });

const cardQuestion = (
  id: string,
  prompt: string,
  texts: [string, string, string, string],
  correctId: string,
  wrongHint: string,
  correctNote: string,
): Question => ({
  id,
  prompt,
  options: [option('a', texts[0]), option('b', texts[1]), option('c', texts[2]), option('d', texts[3])],
  correctId,
  wrongHint,
  correctNote,
});

export const PLAYER_CARDS: PlayerCard[] = [
  {
    id: 'mcdavid',
    name: 'Коннор Макдэвид',
    team: 'Эдмонтон Ойлерс',
    number: 97,
    ask: 'number',
    question: cardQuestion(
      'mcdavid-number',
      'Какой номер на свитере у Коннора Макдэвида?',
      ['29', '97', '87', '34'],
      'b',
      'Это не номер Кросби и не номер Мэттьюса. И не 29.',
      'Коннор Макдэвид играет за «Эдмонтон Ойлерс» под номером 97.',
    ),
  },
  {
    id: 'crosby',
    name: 'Сидни Кросби',
    team: 'Питтсбург Пингвинз',
    number: 87,
    ask: 'team',
    question: cardQuestion(
      'crosby-team',
      'В какой команде играет Сидни Кросби?',
      ['Торонто Мейпл Лифс', 'Эдмонтон Ойлерс', 'Питтсбург Пингвинз', 'Колорадо Эвеланш'],
      'c',
      'Торонто и Эдмонтон — чужие раздевалки. Он играет в Пенсильвании.',
      'Сидни Кросби — «Питтсбург Пингвинз», номер 87.',
    ),
  },
  {
    id: 'matthews',
    name: 'Остон Мэттьюс',
    team: 'Торонто Мейпл Лифс',
    number: 34,
    ask: 'name',
    question: cardQuestion(
      'matthews-name',
      'Кто в «Торонто Мейпл Лифс» носит номер 34?',
      ['Коннор Макдэвид', 'Остон Мэттьюс', 'Сидни Кросби', 'Кейл Макар'],
      'b',
      'Капитан Эдмонтона и капитан Питтсбурга — это другие люди.',
      'Номер 34 в «Торонто Мейпл Лифс» — Остон Мэттьюс.',
    ),
  },
  {
    id: 'mackinnon',
    name: 'Нейтан Маккиннон',
    team: 'Колорадо Эвеланш',
    number: 29,
    ask: 'number',
    question: cardQuestion(
      'mackinnon-number',
      'Какой номер на свитере у Нейтана Маккиннона?',
      ['8', '97', '29', '88'],
      'c',
      '8 — номер его партнёра по «Колорадо», не его собственный.',
      'Нейтан Маккиннон, «Колорадо Эвеланш», номер 29.',
    ),
  },
  {
    id: 'makar',
    name: 'Кейл Макар',
    team: 'Колорадо Эвеланш',
    number: 8,
    ask: 'team',
    question: cardQuestion(
      'makar-team',
      'В какой команде играет Кейл Макар?',
      ['Эдмонтон Ойлерс', 'Питтсбург Пингвинз', 'Торонто Мейпл Лифс', 'Колорадо Эвеланш'],
      'd',
      'Он защитник, и его команда играет в Денвере.',
      'Кейл Макар — «Колорадо Эвеланш», номер 8.',
    ),
  },
];
