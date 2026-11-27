import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'Kalai Pechu (Art Spoken)',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
}
