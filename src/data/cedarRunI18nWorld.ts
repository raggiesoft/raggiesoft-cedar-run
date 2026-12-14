/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunI18nWorld.ts — Canonical `en-US` Locale Pack Registry
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS GUIDE):
 *   Maps `cedarrun.raggiesoft.com` routes and UI strings strictly to `EN_US_PACK`
 *   under the RaggieSoft Network `en-US` Language Standard.
 * ============================================================================
 */

import {
  EN_US_PACK,
  type CedarRunLocalePack,
  type LocaleCode
} from './cedarRunI18nTypes';

export const CEDAR_RUN_LOCALES: Record<LocaleCode, CedarRunLocalePack> = {
  'en-us': EN_US_PACK
};

export function getCedarRunLocalePack(_rawCode?: string | null): CedarRunLocalePack {
  void _rawCode;
  return EN_US_PACK;
}
