import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-root">
      <app-initial *ngIf="view()==='register'" (start)="startGame()"></app-initial>
      <app-playground *ngIf="view()==='game'"></app-playground>
    </div>
  `,
  styles: ['.app-root{font-family:Arial,Helvetica,sans-serif}'],
})
export class AppRootComponent {
  private _view = signal<'register' | 'game'>('register');
  view = this._view;

  startGame() {
    this._view.set('game');
  }
}
