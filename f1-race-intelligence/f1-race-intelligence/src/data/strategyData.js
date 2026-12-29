export const tyreCompounds = {
  soft: { name: 'Soft', color: '#FF3333', abbreviation: 'S' },
  medium: { name: 'Medium', color: '#FFD700', abbreviation: 'M' },
  hard: { name: 'Hard', color: '#FFFFFF', abbreviation: 'H' },
  intermediate: { name: 'Intermediate', color: '#39B54A', abbreviation: 'I' },
  wet: { name: 'Wet', color: '#0072C6', abbreviation: 'W' },
};

export const driverStrategies = [
  {
    driver: 'Max Verstappen',
    team: 'Red Bull Racing',
    color: '#3671C6',
    stints: [
      { compound: 'soft', startLap: 1, endLap: 14, laps: 14 },
      { compound: 'medium', startLap: 15, endLap: 34, laps: 20 },
      { compound: 'hard', startLap: 35, endLap: 51, laps: 17 },
    ],
  },
  {
    driver: 'George Russell',
    team: 'Mercedes',
    color: '#27F4D2',
    stints: [
      { compound: 'medium', startLap: 1, endLap: 18, laps: 18 },
      { compound: 'hard', startLap: 19, endLap: 51, laps: 33 },
    ],
  },
  {
    driver: 'Isack Hadjar',
    team: 'Racing Bulls',
    color: '#6692FF',
    stints: [
      { compound: 'soft', startLap: 1, endLap: 12, laps: 12 },
      { compound: 'medium', startLap: 13, endLap: 30, laps: 18 },
      { compound: 'hard', startLap: 31, endLap: 51, laps: 21 },
    ],
  },
  {
    driver: 'Kimi Antonelli',
    team: 'Mercedes',
    color: '#27F4D2',
    stints: [
      { compound: 'soft', startLap: 1, endLap: 16, laps: 16 },
      { compound: 'hard', startLap: 17, endLap: 38, laps: 22 },
      { compound: 'medium', startLap: 39, endLap: 51, laps: 13 },
    ],
  },
];

export const powerUnitData = {
  components: [
    { name: 'ICE', fullName: 'Internal Combustion Engine', status: 'nominal', usage: 68, maxTemp: 980, currentTemp: 920 },
    { name: 'MGU-K', fullName: 'Motor Generator Unit - Kinetic', status: 'nominal', usage: 72, deploymentRate: 94 },
    { name: 'Battery', fullName: 'Energy Store', status: 'nominal', charge: 78, cycles: 4200 },
    { name: 'MGU-H', fullName: 'Motor Generator Unit - Heat', status: 'retired_2026', usage: 0, note: 'Removed from 2026 regulations' },
  ],
  energyFlow: [
    { from: 'Braking', to: 'Energy Recovery', type: 'kinetic' },
    { from: 'Energy Recovery', to: 'Battery', type: 'storage' },
    { from: 'Battery', to: 'MGU-K', type: 'deployment' },
    { from: 'MGU-K', to: 'Rear Wheels', type: 'power' },
  ],
  disclaimer: 'Telemetry integration coming in V2. Values shown are for demonstration purposes only.',
};
