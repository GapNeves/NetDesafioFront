import { Injectable } from '@angular/core';
import { ApiService } from './api.service';

export interface Lead {
  id: number,
  contactFirstName: string,
  contactFullName: string,
  contactEmail: string,
  phoneNumber: string,
  suburb: string,
  category: string,
  description: string,
  price: number,
  dateCreated: string,
  status: boolean
}

export interface LeadsResponse {
  success: boolean;
  count: number;
  records: Lead[];
}

export interface LeadUpdateDto {
  contactFirstName?: string;
  suburb?: string;
  category?: string;
  description?: string;
  price?: number;
  contactFullName?: string;
  phoneNumber?: string;
  contactEmail?: string;
  status?: boolean;
}

export interface UpdateLeadResponse {
  success: boolean;
  message: string;
  lead: Lead;
}

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  constructor(private apiService: ApiService) {}

  async getLeads(): Promise<Lead[]> {
    const response = await this.apiService.get<LeadsResponse>('/leads');
    return response.records;
  }

  async updateLeadStatus(leadId: number, status: boolean): Promise<UpdateLeadResponse> {
    const updateData: LeadUpdateDto = { status };
    return await this.apiService.patch<UpdateLeadResponse>(`/leads/${leadId}`, updateData);
  }

}
