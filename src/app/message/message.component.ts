import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-message',
  template: `<div *ngIf="error" class="msg" [class.error]="severity==='error'" [class.success]="severity==='success'">{{error}}</div>` ,
  styles: [`.msg{padding:8px;margin:6px 0;border-radius:4px}.error{background:#ffdddd;border:1px solid #ff7b7b}.success{background:#ddffea;border:1px solid #7bffb3}`]
})
export class MessageComponent {
  @Input() error: string | null = null;
  @Input() severity: 'error' | 'success' = 'error';
}
