# @captchacat/nextjs

Next.js integration for Captchacat.

## Installation

```bash
npm install @captchacat/nextjs
```

## Usage

### Basic Form (Recommended)

The captcha token is automatically added as a hidden `captchacat-token` field when the user completes verification.

```tsx
"use client";

import { Captchacat } from "@captchacat/nextjs";

function LoginForm() {
  return (
    <form action="/api/login" method="POST">
      <input name="username" type="text" />
      <input name="password" type="password" />
      <Captchacat siteKey="your-site-key" />
      <button type="submit">Login</button>
    </form>
  );
}
```

### With Callback (Optional)

Use `onVerify` if you need to know when verification completes (e.g., enable submit button).

```tsx
<Captchacat siteKey="your-site-key" onVerify={(token) => setIsVerified(true)} />
```

## Server-Side Validation

Validate the `captchacat-token` from the form submission:

```ts
// app/api/login/route.ts
import { validateCaptchacatToken } from "@captchacat/nextjs/server";

export async function POST(request: Request) {
  const formData = await request.formData();
  const token = formData.get("captchacat-token") as string;

  const result = await validateCaptchacatToken({
    apiKey: process.env.CAPTCHACAT_API_KEY!,
    token,
  });

  if (!result.valid) {
    return Response.json({ error: "Captcha failed" }, { status: 403 });
  }

  // Captcha valid - proceed with login
  const username = formData.get("username");
  const password = formData.get("password");
  // ...
}
```

## API

### `<Captchacat />`

| Prop       | Type                      | Required | Description                       |
| ---------- | ------------------------- | -------- | --------------------------------- |
| `siteKey`  | `string`                  | Yes      | Your site key from the dashboard  |
| `onVerify` | `(token: string) => void` | No       | Called when verification succeeds |

### `validateCaptchacatToken(options)`

| Option   | Type     | Required |
| -------- | -------- | -------- |
| `apiKey` | `string` | Yes      |
| `token`  | `string` | Yes      |

Returns: `Promise<{ valid: boolean, message?: string }>`
