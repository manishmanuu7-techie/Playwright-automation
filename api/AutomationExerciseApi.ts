import { APIRequestContext, expect } from '@playwright/test';
import { TestUser } from '../utils/testData';

export class AutomationExerciseApi {
  constructor(private readonly request: APIRequestContext) {}

  async createAccount(user: TestUser): Promise<void> {
    const response = await this.request.post('/api/createAccount', {
      form: user
    });
    expect(response.ok(), `Create account failed: ${await response.text()}`).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(201);
    expect(body.message).toContain('User created');
  }

  async verifyLogin(email: string, password: string): Promise<void> {
    const response = await this.request.post('/api/verifyLogin', {
      form: { email, password }
    });
    expect(response.ok(), `Verify login failed: ${await response.text()}`).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('User exists');
  }

  async getProducts(): Promise<unknown[]> {
    const response = await this.request.get('/api/productsList');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    return body.products;
  }

  async deleteAccount(email: string, password: string): Promise<void> {
    const response = await this.request.delete('/api/deleteAccount', {
      form: { email, password }
    });
    if (!response.ok()) {
      throw new Error(`Delete account failed: ${await response.text()}`);
    }
    const body = await response.json();
    expect(body.responseCode).toBe(200);
  }
}