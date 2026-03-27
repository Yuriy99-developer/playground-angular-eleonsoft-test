import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { TaskNoteComponent } from './task-note/task-note.component';
import { PlaygroundComponent } from './game/PlaygroundComponent';
import { InitialComponent } from './app/initial/initial.component';
import { NameFieldsComponent } from './app/name-fields/name-fields.component';
import { MessageComponent } from './app/message/message.component';
import { ScoresTableComponent } from './app/scores-table/scores-table.component';
import { AppRootComponent } from './app/app-root.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { A11yModule } from '@angular/cdk/a11y';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    PlaygroundComponent,
    TaskNoteComponent,
    InitialComponent,
    NameFieldsComponent,
    MessageComponent,
    ScoresTableComponent,
    AppRootComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    MatSlideToggleModule,
    A11yModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppRootComponent],
})
export class AppModule {}
