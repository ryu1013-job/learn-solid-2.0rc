import { delay } from './delay';

export type Profile = {
  id: number;
  name: string;
  role: string;
  bio: string;
};

export const PROFILES: Profile[] = [
  {
    id: 1,
    name: 'Ada Lovelace',
    role: 'Mathematician',
    bio: 'Wrote the first algorithm intended for a machine.',
  },
  {
    id: 2,
    name: 'Grace Hopper',
    role: 'Rear Admiral / Compiler',
    bio: 'Invented the compiler and popularized machine-independent languages.',
  },
  {
    id: 3,
    name: 'Margaret Hamilton',
    role: 'Software engineer',
    bio: 'Led the Apollo flight software that took humans to the moon.',
  },
];

export async function fetchProfile(id: number): Promise<Profile> {
  await delay(id === 3 ? 1100 : 450);
  if (id === 0) {
    throw new Error('id 0 は存在しません（Errored デモ）');
  }
  const profile = PROFILES.find((item) => item.id === id);
  if (!profile) {
    throw new Error(`user ${id} not found`);
  }
  return profile;
}

export async function fetchPanel(name: string, ms: number): Promise<string> {
  await delay(ms);
  return name;
}
