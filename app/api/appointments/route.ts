import { NextRequest, NextResponse } from 'next/server';
import {
  getServiceLabelBySlug,
  validateAppointmentInput,
  type AppointmentRequest,
} from '@/lib/site-data';

const MAX_REQUESTS = 100;
const recentRequests: AppointmentRequest[] = [];

function generateReferenceCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `WUD-${num}`;
}

export async function GET() {
  return NextResponse.json({
    requests: recentRequests.slice(0, 20),
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please check your entries and try again.' },
      { status: 400 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const zip = typeof body.zip === 'string' ? body.zip.trim() : '';
  const service = typeof body.service === 'string' ? body.service.trim() : '';
  const dog = typeof body.dog === 'string' ? body.dog.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1000) : '';

  const errors = validateAppointmentInput({ name, contact, zip, service, dog });
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const record: AppointmentRequest = {
    id: crypto.randomUUID(),
    referenceCode: generateReferenceCode(),
    name: name.slice(0, 120),
    contact: contact.slice(0, 160),
    zip,
    service,
    serviceLabel: getServiceLabelBySlug(service),
    dog: dog.slice(0, 160),
    notes,
    createdAt: new Date().toISOString(),
  };

  recentRequests.unshift(record);
  if (recentRequests.length > MAX_REQUESTS) {
    recentRequests.pop();
  }

  return NextResponse.json({ request: record }, { status: 201 });
}
