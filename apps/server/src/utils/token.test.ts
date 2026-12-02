import { describe, it, expect } from 'bun:test';
import { generateAccessToken, generateRefreshToken } from './token';

describe('Token Utilities (Bun Test)', () => {
  const samplePayload = {
    id: 'user_123456789',
    email: 'admin@nexaforge.com',
    role: 'ADMIN',
  };

  it('should generate a valid JWT access token', () => {
    const token = generateAccessToken(samplePayload);
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
    expect(token.split('.')).toHaveLength(3);
  });

  it('should generate a valid JWT refresh token', () => {
    const refreshToken = generateRefreshToken(samplePayload);
    expect(refreshToken).toBeDefined();
    expect(typeof refreshToken).toBe('string');
    expect(refreshToken.split('.')).toHaveLength(3);
  });
});
