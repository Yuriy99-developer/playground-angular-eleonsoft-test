import { Injectable, signal, Signal } from '@angular/core';

export interface Player {
  fullName: string;
  nickname: string;
  level: number;
  avgAccuracy: number;
}

@Injectable({ providedIn: 'root' })
export class ScoresService {
  private _players = signal<Player[]>([]);

  readonly players: Signal<Player[]> = this._players;

  addPlayer(p: Player) {
    this._players.update((arr) => [...arr, p]);
  }

  hasNickname(nick: string) {
    return this._players().some((p) => p.nickname === nick);
  }

  clear() {
    this._players.set([]);
  }
}
