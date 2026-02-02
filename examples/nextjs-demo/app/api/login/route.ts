import { NextResponse } from 'next/server';
import { validateCaptchacatToken } from '@captchacat/nextjs/server';

export async function POST(request: Request) {
  const formData = await request.formData();

  const username = formData.get('username') as string;
  const token = formData.get('captchacat-token') as string;

  // Validate captcha token
  if (!token) {
    return NextResponse.json(
      { error: 'Captcha token missing' },
      { status: 400 }
    );
  }

  const result = await validateCaptchacatToken({
    apiKey: '', // Your Captchacat API key here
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
