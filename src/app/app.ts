import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InvitedComponent } from './components/invited/invited.component';
import { AcceptedComponent } from './components/accepted/accepted.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [
    RouterOutlet,
    InvitedComponent,
    AcceptedComponent,
    CommonModule
  ],
})
export class App {
  protected readonly title = signal('net-desafio-frontend');

  protected readonly activeTab = signal<'invited' | 'accepted'>('invited');

  protected setActiveTab(tab: 'invited' | 'accepted') {
    this.activeTab.set(tab);
  }
}
