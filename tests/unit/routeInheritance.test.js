import { describe, it, expect, beforeEach } from 'vitest';
import {
  inheritConfigurationFromParentRoute,
} from '../../src/utils/route/routeResolver.js';
import { resolveEffectiveRouteConfig } from '../../src/utils/section/sectionPreloadOrchestrator.js';
import { guardCheckAuthentication } from '../../src/utils/route/routeGuards.js';

beforeEach(() => {
  delete window.performanceTracker;
});

describe('S4 — inheritConfigFromParent requiresAuth', () => {
  it('inherits requiresAuth from /dashboard for direct child routes', () => {
    const childRoute = {
      slug: '/dashboard/payout',
      inheritConfigFromParent: true,
      supportedRoles: ['creator'],
    };

    const merged = inheritConfigurationFromParentRoute(childRoute);

    expect(merged.requiresAuth).toBe(false);
  });

  it('inherits requiresAuth through nested inheritConfigFromParent chain', () => {
    const childRoute = {
      slug: '/dashboard/settings/privacy-security',
      inheritConfigFromParent: true,
      supportedRoles: ['creator'],
    };

    const merged = inheritConfigurationFromParentRoute(childRoute);

    expect(merged.requiresAuth).toBe(false);
  });

  it('resolveEffectiveRouteConfig matches inheritConfigurationFromParentRoute', () => {
    const childRoute = {
      slug: '/dashboard/settings/privacy-security',
      inheritConfigFromParent: true,
    };

    const effective = resolveEffectiveRouteConfig(childRoute);

    expect(effective.requiresAuth).toBe(false);
  });

  it('auth guard allows unauthenticated access on inherited public dashboard route', () => {
    const effective = resolveEffectiveRouteConfig({
      slug: '/dashboard/payout',
      inheritConfigFromParent: true,
      supportedRoles: ['creator'],
    });

    const result = guardCheckAuthentication(effective, {
      isAuthenticated: false,
      userRole: 'guest',
      userProfile: {},
    });

    expect(result.allow).toBe(true);
  });

  it('returns route unchanged when inheritConfigFromParent is false', () => {
    const route = {
      slug: '/log-in',
      requiresAuth: false,
      inheritConfigFromParent: false,
    };

    expect(inheritConfigurationFromParentRoute(route)).toEqual(route);
  });

  it('inherits assetPreload from /dashboard for direct child routes (C-02)', () => {
    const merged = inheritConfigurationFromParentRoute({
      slug: '/dashboard/payout',
      inheritConfigFromParent: true,
      supportedRoles: ['creator'],
    });

    expect(Array.isArray(merged.assetPreload)).toBe(true);
    expect(merged.assetPreload.some((entry) => entry.flag === 'dashboard.logo')).toBe(true);
  });

  it('concatenates parent and child assetPreload when child adds entries (C-02)', () => {
    const merged = inheritConfigurationFromParentRoute({
      slug: '/dashboard/overview',
      inheritConfigFromParent: true,
      supportedRoles: ['creator'],
      assetPreload: [
        {
          name: 'dashboard-metrics-lib',
          src: '/scripts/dashboard-metrics.js',
          type: 'script',
          priority: 'high',
        },
      ],
    });

    expect(merged.assetPreload.some((entry) => entry.flag === 'dashboard.logo')).toBe(true);
    expect(merged.assetPreload.some((entry) => entry.src === '/scripts/dashboard-metrics.js')).toBe(true);
  });
});
