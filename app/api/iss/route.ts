import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('http://api.open-notify.org/iss-now.json', {
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `ISS API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('ISS proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch ISS position' },
      { status: 500 }
    );
  }
}
