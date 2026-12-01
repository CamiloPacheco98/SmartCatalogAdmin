import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

type PolicyBlock =
  | { type: 'p'; html: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

interface PolicySection {
  title: string;
  blocks: PolicyBlock[];
}

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [AsyncPipe, TranslatePipe],
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.css'],
})
export class PrivacyPolicyComponent {
  readonly lastUpdated = '2026-12-01';

  readonly sections$: Observable<PolicySection[]> = inject(TranslateService).stream(
    'app.privacyPolicy.sections'
  );
}
