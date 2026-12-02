import { describe, it, expect } from 'bun:test';
import { HTTPStatusCode } from './httpCode';

describe('HTTPStatusCode Enum (Bun Test)', () => {
  it('should match standard HTTP status codes', () => {
    expect(HTTPStatusCode.OK).toBe(200);
    expect(HTTPStatusCode.Created).toBe(201);
    expect(HTTPStatusCode.NoContent).toBe(204);
    expect(HTTPStatusCode.BadRequest).toBe(400);
    expect(HTTPStatusCode.Unauthorized).toBe(401);
    expect(HTTPStatusCode.Forbidden).toBe(403);
    expect(HTTPStatusCode.NotFound).toBe(404);
    expect(HTTPStatusCode.Conflict).toBe(409);
    expect(HTTPStatusCode.UnprocessableEntity).toBe(422);
    expect(HTTPStatusCode.InternalServerError).toBe(500);
  });
});
