interface ValidationResponse {
  valid: boolean;
  message?: string;
  rawResponse?: any;
}

interface ValidationOptions {
  apiKey: string;
  token: string;
}

/**
 * Validates the Captchacat token server-side.
 */
export async function validateCaptchacatToken(options: ValidationOptions): Promise<ValidationResponse> {
  const { apiKey, token } = options;

  try {
    const response = await fetch("https://challenge.captchacat.com/validate_token", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        api_key: apiKey,
        token: token,
      }),
    });

    // Handle non-200 responses
    if (!response.ok) {
      return { valid: false, message: `Server error: ${response.status}` };
    }

    // Success - the backend returns 200 OK with empty body on valid token
    // Try to parse JSON if there's a body, otherwise just return valid
    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    return { valid: true, rawResponse: data };

  } catch (error) {
    return {
      valid: false,
      message: error instanceof Error ? error.message : "Unknown validation error"
    };
  }
}
