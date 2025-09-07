import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import Provider from '@/models/Provider';
import { z } from 'zod';

// Zod schema for validation
const providerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  code: z.string().min(1, 'Code is required'),
  baseRate: z.number().positive('Base rate must be a positive number'),
  coverage: z.string().min(1, 'Coverage description is required'),
});

// GET: Fetch all providers
export async function GET() {
  try {
    await connectDB();
    const providers = await Provider.find({}).sort({ name: 1 });
    return NextResponse.json(providers);
  } catch (error) {
    console.error('API_PROVIDERS_GET_ERROR', error);
    return new NextResponse('Failed to fetch providers', { status: 500 });
  }
}

// POST: Create a new provider (admin only)
export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (session?.user?.role !== 'admin') {
      return new NextResponse('Unauthorized', { status: 403 });
    }
    
    await connectDB();
    const body = await request.json();
    const validatedData = providerSchema.parse(body);

    const newProvider = new Provider(validatedData);
    await newProvider.save();

    return NextResponse.json(newProvider, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new NextResponse(JSON.stringify(error.errors), { status: 400 });
    }
    console.error('API_PROVIDERS_POST_ERROR', error);
    return new NextResponse('Failed to create provider', { status: 500 });
  }
}