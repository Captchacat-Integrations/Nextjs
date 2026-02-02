# Next.js Demo

Example Next.js app using `@captchacat/nextjs`.

## Run

```bash
# From this directory
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Structure

```
app/
├── page.tsx          # Form with Captchacat component
├── layout.tsx        # Root layout
└── api/login/
    └── route.ts      # Server-side token validation
```

## Configuration

Update these values in the code:

- `page.tsx`: `siteKey="your-site-key"`
- `route.ts`: `apiKey: "your-api-key"`
