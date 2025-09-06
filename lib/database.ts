import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'db', 'instrument-fusion.db');
const db = new Database(dbPath);

// Create tables if they don't exist
export function initializeDatabase() {
  // Table for storing generated instrument combinations
  db.exec(`
    CREATE TABLE IF NOT EXISTS combinations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      instrument1_name TEXT NOT NULL,
      instrument1_emoji TEXT NOT NULL,
      instrument1_category TEXT NOT NULL,
      instrument2_name TEXT NOT NULL,
      instrument2_emoji TEXT NOT NULL,
      instrument2_category TEXT NOT NULL,
      generated_text TEXT NOT NULL,
      generated_image TEXT,
      generated_video TEXT,
      job_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Add video column if it doesn't exist (migration)
  try {
    db.exec(`ALTER TABLE combinations ADD COLUMN generated_video TEXT`);
  } catch (error) {
    // Column already exists, ignore error
  }

  // Add job_id column if it doesn't exist (migration)
  try {
    db.exec(`ALTER TABLE combinations ADD COLUMN job_id TEXT`);
  } catch (error) {
    // Column already exists, ignore error
  }

  // Update generated_image column to allow NULL (migration)
  try {
    // SQLite doesn't support ALTER COLUMN, so we need to recreate the table
    db.exec(`
      CREATE TABLE IF NOT EXISTS combinations_new (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        instrument1_name TEXT NOT NULL,
        instrument1_emoji TEXT NOT NULL,
        instrument1_category TEXT NOT NULL,
        instrument2_name TEXT NOT NULL,
        instrument2_emoji TEXT NOT NULL,
        instrument2_category TEXT NOT NULL,
        generated_text TEXT NOT NULL,
        generated_image TEXT,
        generated_video TEXT,
        job_id TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    // Copy data from old table to new table
    db.exec(`
      INSERT INTO combinations_new 
      SELECT id, instrument1_name, instrument1_emoji, instrument1_category,
             instrument2_name, instrument2_emoji, instrument2_category,
             generated_text, generated_image, generated_video, job_id, created_at
      FROM combinations
    `);
    
    // Drop old table and rename new table
    db.exec(`DROP TABLE combinations`);
    db.exec(`ALTER TABLE combinations_new RENAME TO combinations`);
  } catch (error) {
    // Migration already completed or table doesn't exist, ignore error
  }

  // Table for user preferences (for future features)
  db.exec(`
    CREATE TABLE IF NOT EXISTS preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT NOT NULL,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Table for usage statistics
  db.exec(`
    CREATE TABLE IF NOT EXISTS usage_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      instrument_name TEXT NOT NULL,
      usage_count INTEGER DEFAULT 1,
      last_used_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(instrument_name)
    )
  `);

  // Table for persistent job tracking
  db.exec(`
    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      progress INTEGER DEFAULT 0,
      message TEXT,
      result TEXT,
      error TEXT,
      combination_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (combination_id) REFERENCES combinations (id)
    )
  `);
}

// Initialize database on import
initializeDatabase();

export default db;