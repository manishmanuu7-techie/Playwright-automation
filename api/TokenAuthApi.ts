import { APIRequestContext, expect } from '@playwright/test';

type LoginResponse = {
  accessToken: string;
  refreshToken?: string;
  id: number;
  username: string;
};

export class TokenAuthApi {
  constructor(private readonly request: APIRequestContext) {}

  async loginAndReadProfile(): Promise<void> {
    // DummyJSON is a separate public example of token-based authentication.
    const loginResponse = await this.request.post('/auth/login', {
      data: {
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 30
      }
    });
    expect(loginResponse.ok(), `Token login failed: ${await loginResponse.text()}`).toBeTruthy();

    const loginBody = (await loginResponse.json()) as LoginResponse;
    expect(loginBody.accessToken).toBeTruthy();

    // Reuse the access token in a second API request.
    const profileResponse = await this.request.get('/auth/me', {
      headers: { Authorization: `Bearer ${loginBody.accessToken}` }
    });
    expect(profileResponse.ok(), `Profile request failed: ${await profileResponse.text()}`).toBeTruthy();

    const profile = await profileResponse.json();
    expect(profile.id).toBe(loginBody.id);
    expect(profile.username).toBe(loginBody.username);
  }
}