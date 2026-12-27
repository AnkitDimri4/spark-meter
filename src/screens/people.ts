import type { Person } from '../components/PeopleRow';

export const selected = { name: 'Emma', photo: require('../../assets/images/emma.jpg') };

export const others: readonly Person[] = [
  {
    name: 'Jensen',
    photo: require('../../assets/images/jensen.jpg'),
    crop: { x: -7.703, y: -5.635, width: 91, height: 98 },
    nameShift: { x: 1.3, y: 1 },
  },
  {
    name: 'Jake',
    photo: require('../../assets/images/jake.jpg'),
    crop: { x: -6.586, y: -1.305, width: 95, height: 124 },
    nameShift: { x: -0.7, y: 0 },
  },
];
