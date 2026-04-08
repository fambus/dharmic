import { Chalisa } from '@/types/content';
import { hanumanChalisa } from './hanuman-chalisa';
import { shivChalisa } from './shiv-chalisa';
import { durgaChalisa } from './durga-chalisa';
import { ganeshChalisa } from './ganesh-chalisa';
import { lakshmiChalisa } from './lakshmi-chalisa';

const ALL_CHALISAS: Chalisa[] = [
  hanumanChalisa,
  shivChalisa,
  durgaChalisa,
  ganeshChalisa,
  lakshmiChalisa,
];

export function getAllChalisas(): Chalisa[] {
  return ALL_CHALISAS;
}

export function getChalisaById(id: string): Chalisa | undefined {
  return ALL_CHALISAS.find((c) => c.id === id);
}
