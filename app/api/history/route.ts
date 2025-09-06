import { NextResponse } from 'next/server';
import db from '@/lib/database';
import type { SavedCombination, UsageStats } from '@/lib/types';

// GET - Retrieve history and stats
export async function GET() {
  try {
    // Get recent combinations
    const combinationsStmt = db.prepare(`
      SELECT * FROM combinations 
      ORDER BY created_at DESC 
      LIMIT 20
    `);
    const recentCombinations = combinationsStmt.all() as SavedCombination[];

    // Get usage statistics
    const statsStmt = db.prepare(`
      SELECT * FROM usage_stats 
      ORDER BY usage_count DESC, last_used_at DESC
      LIMIT 10
    `);
    const usageStats = statsStmt.all() as UsageStats[];

    // Get total combinations count
    const countStmt = db.prepare('SELECT COUNT(*) as count FROM combinations');
    const totalCombinations = (countStmt.get() as { count: number }).count;

    return NextResponse.json({
      recentCombinations,
      usageStats,
      totalCombinations
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    return NextResponse.json(
      { error: 'Failed to fetch history' },
      { status: 500 }
    );
  }
}