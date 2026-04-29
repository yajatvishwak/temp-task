import { describe, it, expect, vi } from 'vitest';
import { POST } from '../src/routes/api/debate/+server';

describe('Debate API', () => {
  it('returns pros and cons for a valid option', async () => {
    const request = new Request(new URL('http://localhost/api/debate'), {
      method: 'POST',
      body: JSON.stringify({ optionName: 'Cloud Hosting' })
    });

    // Mocking SvelteKit request event
    const response = await POST({ request } as any);
    const data = await response.json();

    expect(data.pros).toHaveLength(2);
    expect(data.pros[0]).toContain('Cloud Hosting');
  });

  it('returns 400 error for empty option name', async () => {
    const request = new Request(new URL('http://localhost/api/debate'), {
      method: 'POST',
      body: JSON.stringify({ optionName: '' })
    });

    const response = await POST({ request } as any);
    // This test is expected to fail until the candidate adds validation
    expect(response.status).toBe(400);
  });
});
