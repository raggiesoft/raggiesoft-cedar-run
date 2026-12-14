/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunEncyclopediaWorld.ts — Canonical `en-US` Encyclopedia Registry
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS ENCYCLOPEDIA REGISTRY):
 *   Returns `EN_US_ENCYCLOPEDIA` for the 7 interior Cedar Run routes
 *   (`/about/timeline`, `/about/field-guide`, `/about/crafts`, `/about/gear`,
 *   `/crossroads/builder`, `/songbook/instruments`, and `/gallery`).
 * ============================================================================
 */

import type { LocaleCode } from './cedarRunI18nTypes';
import {
  EN_US_ENCYCLOPEDIA,
  type CedarRunEncyclopediaPack
} from './cedarRunEncyclopediaTypes';

export function getCedarRunEncyclopediaPack(_locale?: LocaleCode | string): CedarRunEncyclopediaPack {
  void _locale;
  return EN_US_ENCYCLOPEDIA;
}
