import db from '../database';
import type { JobProgress } from './queueService';

export interface PersistentJob {
  id: string;
  type: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  message: string;
  result?: string;
  error?: string;
  combinationId?: number;
  createdAt: string;
  updatedAt: string;
}

export class JobPersistenceService {
  /**
   * Create a new persistent job record
   */
  static async createJob(
    jobId: string,
    type: string,
    combinationId?: number
  ): Promise<void> {
    try {
      const stmt = db.prepare(`
        INSERT INTO jobs (id, type, status, progress, message, combination_id, created_at, updated_at)
        VALUES (?, ?, 'pending', 0, 'Job created', ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      `);
      
      stmt.run(jobId, type, combinationId);
      console.log(`Created persistent job record: ${jobId}`);
    } catch (error) {
      console.error(`Failed to create persistent job ${jobId}:`, error);
      throw error;
    }
  }

  /**
   * Update job progress in the database
   */
  static async updateJobProgress(
    jobId: string,
    status: JobProgress['status'],
    progress: number,
    message: string,
    result?: any,
    error?: string
  ): Promise<void> {
    try {
      const stmt = db.prepare(`
        UPDATE jobs 
        SET status = ?, progress = ?, message = ?, result = ?, error = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `);
      
      const resultJson = result ? JSON.stringify(result) : null;
      stmt.run(status, progress, message, resultJson, error, jobId);
      console.log(`Updated persistent job ${jobId}: ${status} - ${message}`);
    } catch (error) {
      console.error(`Failed to update persistent job ${jobId}:`, error);
      throw error;
    }
  }

  /**
   * Get job progress from the database
   */
  static async getJobProgress(jobId: string): Promise<PersistentJob | null> {
    try {
      const stmt = db.prepare(`
        SELECT id, type, status, progress, message, result, error, combination_id, created_at, updated_at
        FROM jobs 
        WHERE id = ?
      `);
      
      const row = stmt.get(jobId) as any;
      if (!row) {
        return null;
      }

      return {
        id: row.id,
        type: row.type,
        status: row.status,
        progress: row.progress,
        message: row.message,
        result: row.result ? JSON.parse(row.result) : undefined,
        error: row.error,
        combinationId: row.combination_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      };
    } catch (error) {
      console.error(`Failed to get persistent job ${jobId}:`, error);
      return null;
    }
  }

  /**
   * Get all active jobs (pending or processing)
   */
  static async getActiveJobs(): Promise<PersistentJob[]> {
    try {
      const stmt = db.prepare(`
        SELECT id, type, status, progress, message, result, error, combination_id, created_at, updated_at
        FROM jobs 
        WHERE status IN ('pending', 'processing')
        ORDER BY created_at DESC
      `);
      
      const rows = stmt.all() as any[];
      
      return rows.map(row => ({
        id: row.id,
        type: row.type,
        status: row.status,
        progress: row.progress,
        message: row.message,
        result: row.result ? JSON.parse(row.result) : undefined,
        error: row.error,
        combinationId: row.combination_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    } catch (error) {
      console.error('Failed to get active jobs:', error);
      return [];
    }
  }

  /**
   * Get jobs by combination ID
   */
  static async getJobsByCombinationId(combinationId: number): Promise<PersistentJob[]> {
    try {
      const stmt = db.prepare(`
        SELECT id, type, status, progress, message, result, error, combination_id, created_at, updated_at
        FROM jobs 
        WHERE combination_id = ?
        ORDER BY created_at DESC
      `);
      
      const rows = stmt.all(combinationId) as any[];
      
      return rows.map(row => ({
        id: row.id,
        type: row.type,
        status: row.status,
        progress: row.progress,
        message: row.message,
        result: row.result ? JSON.parse(row.result) : undefined,
        error: row.error,
        combinationId: row.combination_id,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
      }));
    } catch (error) {
      console.error(`Failed to get jobs for combination ${combinationId}:`, error);
      return [];
    }
  }

  /**
   * Clean up old completed/failed jobs (older than 24 hours)
   */
  static async cleanupOldJobs(): Promise<number> {
    try {
      const stmt = db.prepare(`
        DELETE FROM jobs 
        WHERE status IN ('completed', 'failed') 
        AND updated_at < datetime('now', '-24 hours')
      `);
      
      const result = stmt.run();
      console.log(`Cleaned up ${result.changes} old job records`);
      return result.changes;
    } catch (error) {
      console.error('Failed to cleanup old jobs:', error);
      return 0;
    }
  }

  /**
   * Delete a specific job
   */
  static async deleteJob(jobId: string): Promise<boolean> {
    try {
      const stmt = db.prepare(`DELETE FROM jobs WHERE id = ?`);
      const result = stmt.run(jobId);
      return result.changes > 0;
    } catch (error) {
      console.error(`Failed to delete job ${jobId}:`, error);
      return false;
    }
  }

  /**
   * Get job statistics
   */
  static async getJobStats(): Promise<{
    total: number;
    pending: number;
    processing: number;
    completed: number;
    failed: number;
  }> {
    try {
      const stmt = db.prepare(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
          SUM(CASE WHEN status = 'processing' THEN 1 ELSE 0 END) as processing,
          SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
          SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failed
        FROM jobs
      `);
      
      const row = stmt.get() as any;
      return {
        total: row.total || 0,
        pending: row.pending || 0,
        processing: row.processing || 0,
        completed: row.completed || 0,
        failed: row.failed || 0,
      };
    } catch (error) {
      console.error('Failed to get job stats:', error);
      return {
        total: 0,
        pending: 0,
        processing: 0,
        completed: 0,
        failed: 0,
      };
    }
  }
}
