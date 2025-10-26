import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { LeadService, Lead } from '../../services/user.service';
import { EmailLeadDialog } from '../email-lead/email-lead.component';

@Component({
  selector: 'app-lead-list',
  templateUrl: './invited.component.html',
  styleUrls: ['./invited.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
  ],
})
export class InvitedComponent implements OnInit {
  leads: Lead[] = [];
  loading = false;
  error: string | null = null;

  constructor(
    private leadService: LeadService,
    private dialog: MatDialog
  ) { }

  ngOnInit() {
    this.getLeads();
  }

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

  async changeStatus(param: string, lead: Lead) {
    const confirmed = window.confirm('Tem certeza que deseja ' + (param === 'accept' ? 'aceitar' : 'recusar') + ' este lead?');

    if (!confirmed) {
      return;
    }

    try {
      this.loading = true;
      
      if (param === 'decline') {
        const response = await this.leadService.updateLeadStatus(lead.id, false);
        if (response.success) {
          lead.status = false;
          window.alert('Lead recusado com sucesso!');
        } else {
          window.alert('Erro: ' + response.message);
        }
      } else if (param === 'accept') {
        const dialogRef = this.dialog.open(EmailLeadDialog, {
          width: '600px',
          data: lead
        });

        dialogRef.afterClosed().subscribe(async (res) => {
          if (res === true) {
            try {
              const response = await this.leadService.updateLeadStatus(lead.id, true);
              if (response.success) {
                lead.status = true;
                window.alert('Lead aceito com sucesso!');
              } else {
                window.alert('Erro: ' + response.message);
              }
            } catch (error) {
              console.error('Erro ao aceitar lead:', error);
              window.alert('Erro ao aceitar lead. Tente novamente.');
            }
          }
        });
      }
    } catch (error) {
      console.error('Erro ao atualizar status do lead:', error);
      window.alert('Erro ao atualizar status do lead. Tente novamente.');
    } finally {
      this.loading = false;
    }
  }

}
