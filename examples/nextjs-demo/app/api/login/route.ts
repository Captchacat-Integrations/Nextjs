import { NextResponse } from 'next/server';
import { validateByebotToken } from '@byebot/nextjs/server';

export async function POST(request: Request) {
  const formData = await request.formData();

  const username = formData.get('username') as string;
  const token = formData.get('byebot-token') as string;

  // Validate captcha token
  if (!token) {
    return NextResponse.json(
      { error: 'Captcha token missing' },
      { status: 400 }
    );
  }

  const result = await validateByebotToken({
    apiKey: '', // Your Byebot API key here
    token,
  });

  if (!result.valid) {
    return NextResponse.json(
      { error: 'Captcha validation failed' },
      { status: 403 }
    );
  }

  // Captcha valid - in a real app, you'd verify credentials here
  console.log('Login attempt:', { username });

  return NextResponse.json({ success: true, username });
}
