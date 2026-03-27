import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ScoresService } from '../scores.service';

@Component({
  selector: 'app-initial',
  templateUrl: './initial.component.html',
  styleUrls: ['./initial.component.css'],
})
export class InitialComponent {
  @Output() start = new EventEmitter<void>();

  fg: FormGroup;

  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private fb: FormBuilder, private scores: ScoresService) {
    this.fg = this.fb.group({
      nameFields: [null, Validators.required],
      nickName: ['', Validators.required],
    });
  }

  clear() {
    this.fg.reset();
    this.successMessage = null;
    this.errorMessage = null;
  }

  StartGame() {
    this.successMessage = null;
    this.errorMessage = null;
    if (this.fg.invalid) {
      this.errorMessage = 'Please complete the form correctly.';
      return;
    }

    const namePair = this.fg.value.nameFields || { firstName: '', lastName: '' };
    const nick = (this.fg.value.nickName || '').trim();
    const full = `${namePair.firstName || ''} ${namePair.lastName || ''}`.trim();

    if (!nick) {
      this.errorMessage = 'Nickname is required.';
      return;
    }

    if (this.scores.hasNickname(nick)) {
      this.errorMessage = 'Nickname already exists. Choose another.';
      return;
    }

    this.scores.addPlayer({ fullName: full || nick, nickname: nick, level: 0, avgAccuracy: 0 });
    this.successMessage = 'Player registered — starting game...';

    setTimeout(() => {
      this.start.emit();
    }, 400);
  }
}
