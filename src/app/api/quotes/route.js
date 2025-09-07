import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Provider from '@/models/Provider';
import { computePremium } from '@/lib/pricing';
import { z } from 'zod';

const quoteRequestSchema = z.object({
  declaredValue: z.number().positive(),
  // Add other required fields for pricing
  // origin: z.string().min(1),
  // destination: z.string().min(1),
  // cargoType: z.string().min(1),
});

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const { declaredValue } = quoteRequestSchema.parse(body);

    const providers = await Provider.find({ active: true });
    
    if (providers.length === 0) {
      return new NextResponse('No active providers available', { status: 404 });
    }

    const quotes = providers.map(provider => {
      // The pricing engine can be expanded to use more fields from the body
      const premium = computePremium({
        baseRate: provider.baseRate,
        declaredValue,
        // Mock data for now, can be replaced by actual request data
        origin: 'US',
        destination: 'EU',
        cargoType: 'general',
        departureDate: new Date().toISOString(),
        arrivalDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      });
      return { provider, premium };
    });

    // Sort quotes from lowest premium to highest
    quotes.sort((a, b) => a.premium - b.premium);

    return NextResponse.json(quotes);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return new NextResponse(JSON.stringify(error.errors), { status: 400 });
    }
    console.error('API_QUOTES_POST_ERROR', error);
    return new NextResponse('Failed to generate quotes', { status: 500 });
  }
}