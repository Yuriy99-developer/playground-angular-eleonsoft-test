import { Component } from '@angular/core';
import { ScoresService } from '../scores.service';

@Component({
  selector: 'app-scores-table',
  templateUrl: './scores-table.component.html',
  styleUrls: ['./scores-table.component.css'],
})
export class ScoresTableComponent {
  constructor(public scores: ScoresService) {}
}
