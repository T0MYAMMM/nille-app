import { sql } from 'drizzle-orm';
import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

/**
 * SQLite schema. Each row is the persistence shape — repositories are
 * responsible for mapping rows to/from the canonical domain types in
 * `@/types`. Keep this file free of React or domain logic.
 *
 * Timestamps are stored as unix-millis integers; ISO conversions happen
 * at the repository boundary so we keep cheap sorts and arithmetic here.
 */

export const tanks = sqliteTable('tanks', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  capacityLiters: real('capacity_liters').notNull(),
  waterType: text('water_type', {
    enum: ['freshwater', 'brackish', 'saltwater'],
  }).notNull(),
  setupDateMs: integer('setup_date_ms').notNull(),
  notes: text('notes'),
  imageUrl: text('image_url'),
  createdAtMs: integer('created_at_ms')
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
  updatedAtMs: integer('updated_at_ms')
    .notNull()
    .default(sql`(unixepoch() * 1000)`),
});

export const waterTests = sqliteTable('water_tests', {
  id: text('id').primaryKey(),
  tankId: text('tank_id')
    .notNull()
    .references(() => tanks.id, { onDelete: 'cascade' }),
  measuredAtMs: integer('measured_at_ms').notNull(),
  ph: real('ph'),
  temperatureC: real('temperature_c'),
  ammonia: real('ammonia'),
  nitrite: real('nitrite'),
  nitrate: real('nitrate'),
  notes: text('notes'),
});

export const tankResidents = sqliteTable('tank_residents', {
  id: text('id').primaryKey(),
  tankId: text('tank_id')
    .notNull()
    .references(() => tanks.id, { onDelete: 'cascade' }),
  speciesId: text('species_id').notNull(),
  nickname: text('nickname'),
  addedAtMs: integer('added_at_ms').notNull(),
  count: integer('count').notNull().default(1),
});

export const reminders = sqliteTable('reminders', {
  id: text('id').primaryKey(),
  tankId: text('tank_id')
    .notNull()
    .references(() => tanks.id, { onDelete: 'cascade' }),
  kind: text('kind', {
    enum: ['feeding', 'water-change', 'water-test', 'medication'],
  }).notNull(),
  title: text('title').notNull(),
  cadenceHours: integer('cadence_hours').notNull(),
  nextDueAtMs: integer('next_due_at_ms').notNull(),
  enabled: integer('enabled', { mode: 'boolean' }).notNull().default(true),
});

export const feedingLogs = sqliteTable('feeding_logs', {
  id: text('id').primaryKey(),
  tankId: text('tank_id')
    .notNull()
    .references(() => tanks.id, { onDelete: 'cascade' }),
  fedAtMs: integer('fed_at_ms').notNull(),
  foodType: text('food_type'),
  notes: text('notes'),
});

/**
 * Local read-through cache for fish species fetched from Firestore.
 * The seed JSON is also imported into this table on first launch so the
 * Fish Database works fully offline.
 */
export const fishSpecies = sqliteTable('fish_species', {
  id: text('id').primaryKey(),
  scientificName: text('scientific_name').notNull(),
  commonName: text('common_name').notNull(),
  localName: text('local_name'),
  origin: text('origin'),
  imageUrl: text('image_url'),
  description: text('description'),
  habitat: text('habitat'),
  waterType: text('water_type', {
    enum: ['freshwater', 'brackish', 'saltwater'],
  }).notNull(),
  diet: text('diet', { enum: ['herbivore', 'carnivore', 'omnivore'] }).notNull(),
  careLevel: text('care_level', {
    enum: ['beginner', 'intermediate', 'advanced'],
  }).notNull(),
  temperament: text('temperament', {
    enum: ['peaceful', 'semi-aggressive', 'aggressive'],
  }).notNull(),
  maxSizeCm: real('max_size_cm'),
  minTankLiters: real('min_tank_liters'),
  phMin: real('ph_min').notNull(),
  phMax: real('ph_max').notNull(),
  tempMinC: real('temp_min_c').notNull(),
  tempMaxC: real('temp_max_c').notNull(),
  hardnessMinDkh: real('hardness_min_dkh'),
  hardnessMaxDkh: real('hardness_max_dkh'),
  compatibleWithJson: text('compatible_with_json'),
  syncedAtMs: integer('synced_at_ms'),
});

export type TankRow = typeof tanks.$inferSelect;
export type TankInsert = typeof tanks.$inferInsert;
export type WaterTestRow = typeof waterTests.$inferSelect;
export type WaterTestInsert = typeof waterTests.$inferInsert;
export type TankResidentRow = typeof tankResidents.$inferSelect;
export type TankResidentInsert = typeof tankResidents.$inferInsert;
export type ReminderRow = typeof reminders.$inferSelect;
export type ReminderInsert = typeof reminders.$inferInsert;
export type FeedingLogRow = typeof feedingLogs.$inferSelect;
export type FeedingLogInsert = typeof feedingLogs.$inferInsert;
export type FishSpeciesRow = typeof fishSpecies.$inferSelect;
export type FishSpeciesInsert = typeof fishSpecies.$inferInsert;
