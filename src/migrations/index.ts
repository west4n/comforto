import * as migration_20260528_183840_day1_initial_schema from './20260528_183840_day1_initial_schema';

export const migrations = [
  {
    up: migration_20260528_183840_day1_initial_schema.up,
    down: migration_20260528_183840_day1_initial_schema.down,
    name: '20260528_183840_day1_initial_schema'
  },
];
