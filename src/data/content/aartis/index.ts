import { Aarti } from '@/types/content';
import { ganeshAarti } from './ganesh-aarti';
import { hanumanAarti } from './hanuman-aarti';
import { shivAarti } from './shiv-aarti';
import { lakshmiAarti } from './lakshmi-aarti';
import { durgaAarti } from './durga-aarti';
import { vishnuAarti } from './vishnu-aarti';
import { krishnaAarti } from './krishna-aarti';
import { saraswatiAarti } from './saraswati-aarti';
import { omJaiJagdishAarti } from './om-jai-jagdish-aarti';
import { jaiAmbeGauriAarti } from './jai-ambe-gauri-aarti';
import { kunjBihariAarti } from './kunj-bihari-aarti';
import { jaiLakshmiMataAarti } from './jai-lakshmi-mata-aarti';
import { ramayanAarti } from './ramayan-aarti';
import { shivShankarAarti } from './shiv-shankar-aarti';
import { santoshiMataAarti } from './santoshi-mata-aarti';
import { saiBabaAarti } from './sai-baba-aarti';
import { sukhkartaDukhartaAarti } from './sukhkarta-dukhharta-aarti';
import { kaliMataAarti } from './kali-mata-aarti';
import { radhaKrishnaAarti } from './radha-krishna-aarti';
import { bajrangBaliAarti } from './bajrang-bali-aarti';

const ALL_AARTIS: Aarti[] = [
  omJaiJagdishAarti,
  ganeshAarti,
  hanumanAarti,
  shivAarti,
  lakshmiAarti,
  durgaAarti,
  vishnuAarti,
  krishnaAarti,
  saraswatiAarti,
  jaiAmbeGauriAarti,
  kunjBihariAarti,
  jaiLakshmiMataAarti,
  ramayanAarti,
  shivShankarAarti,
  santoshiMataAarti,
  saiBabaAarti,
  sukhkartaDukhartaAarti,
  kaliMataAarti,
  radhaKrishnaAarti,
  bajrangBaliAarti,
];

export function getAllAartis(): Aarti[] {
  return ALL_AARTIS;
}

export function getAartiById(id: string): Aarti | undefined {
  return ALL_AARTIS.find((a) => a.id === id);
}

export function getAartisByDeity(deity: string): Aarti[] {
  return ALL_AARTIS.filter((a) => a.deity === deity);
}
