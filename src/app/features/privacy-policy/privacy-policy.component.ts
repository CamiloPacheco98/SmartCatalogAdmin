import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

/** All texts live in public/i18n/*.json under this prefix. */
const PREFIX = 'app.privacyPolicy.';

const FIREBASE_PRIVACY_URL = 'https://firebase.google.com/support/privacy';
const GOOGLE_PRIVACY_URL = 'https://policies.google.com/privacy';

/** A text key. When `labeled`, the key holds `{ label, text }` and the label is shown in bold. */
interface PolicyText {
  key: string;
  labeled?: boolean;
}

interface PolicyCell {
  key: string;
  url?: string;
}

type PolicyBlock =
  | { kind: 'paragraph'; text: PolicyText }
  | { kind: 'linkParagraph'; key: string; url: string }
  | { kind: 'list'; items: PolicyText[] }
  | { kind: 'table'; headers: string[]; rows: PolicyCell[][] };

interface PolicySection {
  key: string;
  blocks: PolicyBlock[];
}

const paragraph = (key: string, labeled = false): PolicyBlock => ({
  kind: 'paragraph',
  text: { key: PREFIX + key, labeled },
});

const list = (prefix: string, ids: string[], labeled = false): PolicyBlock => ({
  kind: 'list',
  items: ids.map(id => ({ key: `${PREFIX}${prefix}.${id}`, labeled })),
});

/**
 * Table whose header texts are at `<prefix>.<column>` and cell texts at `<prefix>.<row>.<column>`.
 * `urls` adds a link to the cells of the given column, per row.
 */
const table = (
  prefix: string,
  headerColumns: string[],
  rowColumns: string[],
  rows: string[],
  urls: Record<string, Record<string, string>> = {}
): PolicyBlock => ({
  kind: 'table',
  headers: headerColumns.map(col => `${PREFIX}${prefix}.${col}`),
  rows: rows.map(row =>
    rowColumns.map(col => ({ key: `${PREFIX}${prefix}.${row}.${col}`, url: urls[row]?.[col] }))
  ),
});

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [NgTemplateOutlet, TranslatePipe],
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.css'],
})
export class PrivacyPolicyComponent {
  readonly prefix = PREFIX;
  readonly lastUpdated = '2026-12-01';

  readonly sections: PolicySection[] = [
    {
      key: 'introduction',
      blocks: [paragraph('introduction.p1'), paragraph('introduction.p2')],
    },
    {
      key: 'dataCollected',
      blocks: [
        paragraph('dataCollected.intro'),
        table(
          'dataCollected.table',
          ['category', 'data', 'source'],
          ['category', 'data', 'source'],
          ['account', 'profile', 'cart', 'orders', 'device']
        ),
        paragraph('dataCollected.permissions', true),
      ],
    },
    {
      key: 'dataUse',
      blocks: [
        paragraph('dataUse.intro'),
        list('dataUse.items', ['signIn', 'verify', 'cart', 'advisor', 'profile', 'security']),
        paragraph('dataUse.noSale'),
      ],
    },
    {
      key: 'thirdParties',
      blocks: [
        paragraph('thirdParties.intro'),
        table(
          'thirdParties.table',
          ['service', 'purpose'],
          ['name', 'purpose'],
          ['auth', 'firestore', 'storage'],
          {
            auth: { name: FIREBASE_PRIVACY_URL },
            firestore: { name: FIREBASE_PRIVACY_URL },
            storage: { name: FIREBASE_PRIVACY_URL },
          }
        ),
        { kind: 'linkParagraph', key: PREFIX + 'thirdParties.googlePolicy', url: GOOGLE_PRIVACY_URL },
      ],
    },
    {
      key: 'sharing',
      blocks: [
        paragraph('sharing.intro'),
        list('sharing.items', ['advisor', 'providers', 'authorities'], true),
        paragraph('sharing.noSale'),
      ],
    },
    {
      key: 'retention',
      blocks: [
        paragraph('retention.p1'),
        paragraph('retention.deleteAccount', true),
        paragraph('retention.local'),
      ],
    },
    { key: 'security', blocks: [paragraph('security.p1')] },
    {
      key: 'rights',
      blocks: [
        paragraph('rights.intro'),
        list('rights.items', ['access', 'update', 'delete', 'revoke', 'complain'], true),
        paragraph('rights.howTo'),
      ],
    },
    { key: 'minors', blocks: [paragraph('minors.p1')] },
    {
      key: 'contact',
      blocks: [
        paragraph('contact.changes'),
        paragraph('contact.questions'),
        list('contact.items', ['controller', 'email', 'country']),
      ],
    },
  ];
}
