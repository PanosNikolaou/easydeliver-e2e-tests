import { test, expect } from '../fixtures/test-fixtures';
import { DashboardPage } from '../../pages/DashboardPage';
import { SettingsPage } from '../../pages/SettingsPage';

test.describe('Settings Page (Authenticated)', () => {
  let dashboardPage: DashboardPage;
  let settingsPage: SettingsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    dashboardPage = new DashboardPage(authenticatedPage);
    settingsPage = new SettingsPage(authenticatedPage);
  });

  test('settings page is accessible from sidebar', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.expectLoaded();
  });

  test('settings page heading is correct', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await expect(authenticatedPage.locator('h1')).toContainText(/settings|ρυθμίσεις/i);
  });

  test('settings category tabs are visible', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    const tabs = settingsPage.categoryTabs;
    if (await tabs.count() > 0) {
      await expect(tabs.first()).toBeVisible();
    }
  });

  test('general settings category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/general|γενικά/i);
  });

  test('mobile notifications category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/mobile|κινητή/i);
  });

  test('customer notifications category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/customer|πελατών/i);
  });

  test('ai proposals category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/ai|βοηθός/i);
  });

  test('integrations category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/integrations|ενσωματώσεις/i);
  });

  test('eu regulations category opens', async ({ authenticatedPage }) => {
    await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
    await settingsPage.clickCategory(/eu|εΕ|κανονισμοί/i);
  });
});

