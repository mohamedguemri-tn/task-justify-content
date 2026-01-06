import * as crypto from 'crypto';

interface TokenData {
  email: string;
  token: string;
  createdAt: number;
}

class AuthService {
  private tokens: Map<string, TokenData> = new Map();
  private emailToToken: Map<string, string> = new Map();

  generateToken(email: string): string {
    if (!this.isValidEmail(email)) {
      throw new Error('Invalid email format');
    }

    const existingToken = this.emailToToken.get(email);
    if (existingToken) {
      return existingToken;
    }

    const token = crypto.randomBytes(32).toString('hex');
    const tokenData: TokenData = {
      email,
      token,
      createdAt: Date.now()
    };

    this.tokens.set(token, tokenData);
    this.emailToToken.set(email, token);

    return token;
  }

  validateToken(token: string): boolean {
    return this.tokens.has(token);
  }

  getTokenData(token: string): TokenData | undefined {
    return this.tokens.get(token);
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

export const authService = new AuthService();
