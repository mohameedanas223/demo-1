export const driverStandings = [
  { position: 1, driver: 'Kimi Antonelli', team: 'Mercedes', nationality: 'Italian', points: 285, wins: 4, podiums: 11, color: '#27F4D2' },
  { position: 2, driver: 'George Russell', team: 'Mercedes', nationality: 'British', points: 261, wins: 3, podiums: 10, color: '#27F4D2' },
  { position: 3, driver: 'Lando Norris', team: 'McLaren', nationality: 'British', points: 249, wins: 3, podiums: 9, color: '#FF8000' },
  { position: 4, driver: 'Oscar Piastri', team: 'McLaren', nationality: 'Australian', points: 232, wins: 2, podiums: 8, color: '#FF8000' },
  { position: 5, driver: 'Charles Leclerc', team: 'Ferrari', nationality: 'Monegasque', points: 220, wins: 2, podiums: 8, color: '#E8002D' },
  { position: 6, driver: 'Max Verstappen', team: 'Red Bull Racing', nationality: 'Dutch', points: 215, wins: 2, podiums: 7, color: '#3671C6' },
  { position: 7, driver: 'Lewis Hamilton', team: 'Ferrari', nationality: 'British', points: 178, wins: 1, podiums: 6, color: '#E8002D' },
  { position: 8, driver: 'Isack Hadjar', team: 'Racing Bulls', nationality: 'French', points: 118, wins: 0, podiums: 3, color: '#6692FF' },
  { position: 9, driver: 'Carlos Sainz', team: 'Williams', nationality: 'Spanish', points: 102, wins: 0, podiums: 2, color: '#1868DB' },
  { position: 10, driver: 'Alexander Albon', team: 'Williams', nationality: 'Thai', points: 78, wins: 0, podiums: 1, color: '#1868DB' },
];

export const constructorStandings = [
  { position: 1, team: 'Mercedes', points: 546, color: '#27F4D2' },
  { position: 2, team: 'McLaren', points: 481, color: '#FF8000' },
  { position: 3, team: 'Ferrari', points: 398, color: '#E8002D' },
  { position: 4, team: 'Red Bull Racing', points: 320, color: '#3671C6' },
  { position: 5, team: 'Racing Bulls', points: 156, color: '#6692FF' },
  { position: 6, team: 'Williams', points: 180, color: '#1868DB' },
];

export const driverBattleData = {
  driver1: {
    name: 'Max Verstappen',
    team: 'Red Bull Racing',
    number: 1,
    color: '#3671C6',
    stats: {
      qualifyingPace: 95,
      racePace: 96,
      tyreManagement: 92,
      overtaking: 97,
      consistency: 93,
      energyManagement: 90,
    },
  },
  driver2: {
    name: 'George Russell',
    team: 'Mercedes',
    number: 63,
    color: '#27F4D2',
    stats: {
      qualifyingPace: 93,
      racePace: 94,
      tyreManagement: 95,
      overtaking: 88,
      consistency: 96,
      energyManagement: 93,
    },
  },
};
