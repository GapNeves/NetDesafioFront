import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Lead, LeadService } from '../../services/user.service';

@Component({
  selector: 'app-accepted',
  templateUrl: './accepted.component.html',
  styleUrls: ['./accepted.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class AcceptedComponent {

  leads: Lead[] = [];
  loading = false;
  error: string | null = null;

  constructor(private leadService: LeadService) {}

  async getLeads() {
    try {
      this.loading = true;
      this.error = null;
      this.leads = await this.leadService.getLeads();
    } catch (error) {
      this.error = 'Erro ao carregar leads';
    } finally {
      this.loading = false;
    }
  }

}