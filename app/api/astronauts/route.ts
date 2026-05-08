import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('http://api.open-notify.org/astros.json', {
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Astronauts API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Astronauts proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch astronaut data' },
      { status: 500 }
    );
  }
}
