import { describe, it, expect } from 'bun:test';
import { Token } from './token';

describe('Token Utilities (Bun Test)', () => {
  const secret = 'nexaforge_test_secret_key_for_unit_tests_2026';
  const samplePayload = {
    id: 'user_123456789',
    firstName: 'Marcus',
    lastName: 'Vance',
    email: 'admin@nexaforge.io',
    role: 'ADMIN',
  };

  it('should sign and verify a valid JWT token', () => {
    const token = Token.sign(samplePayload, secret, '1h');
    expect(token).toBeDefined();
    expect(token.split('.')).toHaveLength(3);

    const verified = Token.verify(token, secret) as typeof samplePayload;
    expect(verified.email).toBe(samplePayload.email);
    expect(verified.role).toBe('ADMIN');
  });

  it('should decode token payload without secret', () => {
    const token = Token.sign(samplePayload, secret, '1h');
    const decoded = Token.decode(token) as typeof samplePayload;
    expect(decoded.id).toBe(samplePayload.id);
  });

  it('should track blacklisted tokens', () => {
    const token = Token.sign(samplePayload, secret, '1h');
    expect(Token.isTokenBlacklisted(token)).toBe(true);
    Token.blacklist(token);
    expect(Token.isTokenBlacklisted(token)).toBe(false);
  });
});
