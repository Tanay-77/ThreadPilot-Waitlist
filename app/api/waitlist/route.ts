import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Path to our "Excel" CSV file
const WAITLIST_FILE = path.join(process.cwd(), 'waitlist.csv');

// Helper to get current count
function getWaitlistCount() {
  if (!fs.existsSync(WAITLIST_FILE)) {
    return 23; // Starting base number if file doesn't exist
  }
  const content = fs.readFileSync(WAITLIST_FILE, 'utf-8');
  // Count non-empty lines, subtracting the header if it exists
  const lines = content.split('\n').filter(line => line.trim() !== '');
  // Assuming first line might be a header, let's just count total lines realistically.
  // If we start the file with a header, subtract 1.
  const hasHeader = lines.length > 0 && lines[0].startsWith('Email');
  const actualCount = hasHeader ? lines.length - 1 : lines.length;
  
  return actualCount + 23; // Adding a base of 23 to match your starting point!
}

export async function GET() {
  try {
    const count = getWaitlistCount();
    return NextResponse.json({ count });
  } catch (error) {
    console.error('Error reading waitlist:', error);
    return NextResponse.json({ count: 23 }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // Create file with header if it doesn't exist
    if (!fs.existsSync(WAITLIST_FILE)) {
      fs.writeFileSync(WAITLIST_FILE, 'Email,Date\n', 'utf-8');
    }

    // Append the new email
    const date = new Date().toISOString();
    fs.appendFileSync(WAITLIST_FILE, `${email},${date}\n`, 'utf-8');

    const count = getWaitlistCount();

    return NextResponse.json({ success: true, count });
  } catch (error) {
    console.error('Error saving email:', error);
    return NextResponse.json({ error: 'Failed to save email' }, { status: 500 });
  }
}
