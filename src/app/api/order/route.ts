import { NextRequest, NextResponse } from 'next/server';
import { ratelimit } from '@/lib/ratelimit';
import { orderSchema } from '@/lib/validations';
import { sendOrderConfirmation, sendOrderNotification } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = orderSchema.parse(body);

    // Rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const { success } = await ratelimit.limit(ip);

    if (!success) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in an hour.' },
        { status: 429 }
      );
    }

    // Send emails
    await Promise.all([
      sendOrderConfirmation(validatedData.email, validatedData),
      sendOrderNotification(validatedData),
    ]);

    return NextResponse.json(
      { message: 'Order placed successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Order API error:', error);
    
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to place order' },
      { status: 500 }
    );
  }
}
