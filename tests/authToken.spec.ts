import { test } from '../fixtures/baseFixture';

test('API login -> capture access token -> reuse Bearer token', async ({ tokenAuthApi }) => {
  await tokenAuthApi.loginAndReadProfile();
});