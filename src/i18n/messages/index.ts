import type { Message } from '../define';
import { messages as auth } from './auth';
import { messages as checkout } from './checkout';
import { messages as common } from './common';
import { messages as data } from './data';
import { messages as delivery } from './delivery';
import { messages as demo } from './demo';
import { messages as errors } from './errors';
import { messages as home } from './home';
import { messages as layout } from './layout';
import { messages as linkForm } from './linkForm';
import { messages as links } from './links';
import { messages as onboarding } from './onboarding';
import { messages as pay } from './pay';
import { messages as refund } from './refund';
import { messages as settings } from './settings';
import { messages as settlements } from './settlements';
import { messages as showcase } from './showcase';
import { messages as tour } from './tour';
import { messages as transactions } from './transactions';
import { messages as ui } from './ui';

/**
 * Every message of the app, one file per area (`home.ts`, `links.ts` …). Add a file here when you add an area.
 * Keys are prefixed with the area, so files never collide: `home.title`, `links.empty.title`.
 */
export const messages = {
  en: {
    ...common.en, ...ui.en, ...data.en, ...layout.en, ...errors.en, ...auth.en, ...onboarding.en, ...tour.en, ...settings.en, ...demo.en,
    ...home.en, ...links.en, ...linkForm.en, ...transactions.en, ...settlements.en, ...checkout.en, ...pay.en, ...refund.en, ...delivery.en, ...showcase.en,
  },
  fa: {
    ...common.fa, ...ui.fa, ...data.fa, ...layout.fa, ...errors.fa, ...auth.fa, ...onboarding.fa, ...tour.fa, ...settings.fa, ...demo.fa,
    ...home.fa, ...links.fa, ...linkForm.fa, ...transactions.fa, ...settlements.fa, ...checkout.fa, ...pay.fa, ...refund.fa, ...delivery.fa, ...showcase.fa,
  },
} as Record<'en' | 'fa', Record<MessageKey, Message>>;

export type MessageKey =
  | keyof typeof common.en
  | keyof typeof ui.en
  | keyof typeof data.en
  | keyof typeof layout.en
  | keyof typeof errors.en
  | keyof typeof auth.en
  | keyof typeof onboarding.en
  | keyof typeof tour.en
  | keyof typeof settings.en
  | keyof typeof demo.en
  | keyof typeof home.en
  | keyof typeof links.en
  | keyof typeof linkForm.en
  | keyof typeof transactions.en
  | keyof typeof settlements.en
  | keyof typeof checkout.en
  | keyof typeof pay.en
  | keyof typeof refund.en
  | keyof typeof delivery.en
  | keyof typeof showcase.en;
