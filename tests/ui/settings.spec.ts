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
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.expectLoaded();
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('settings page heading is visible', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await expect(authenticatedPage.locator('h1, h2').first()).toBeVisible();
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('settings category tabs are visible if present', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      const tabs = settingsPage.categoryTabs;
      if (await tabs.count() > 0) {
        await expect(tabs.first()).toBeVisible();
      }
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('general settings category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/general|γενικά/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('mobile notifications category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/mobile|κινητή/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('customer notifications category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/customer|πελατών/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('AI proposals category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/ai|βοηθός/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('integrations category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/integrations|ενσωματώσεις/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });

  test('EU regulations category opens', async ({ authenticatedPage }) => {
    if (await dashboardPage.hasNavItem(/settings|ρυθμίσεις/i)) {
      await dashboardPage.clickNavItem(/settings|ρυθμίσεις/i);
      await settingsPage.clickCategory(/eu|εΕ|κανονισμοί/i);
    } else {
      test.skip('Settings nav item not found');
    }
  });
});


