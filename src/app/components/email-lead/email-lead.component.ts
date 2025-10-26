import { Component, Inject } from "@angular/core";
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { Lead } from '../../services/user.service';

@Component({
    selector: 'app-email-lead',
    templateUrl: './email-lead.component.html',
    styleUrls: ['./email-lead.component.scss'],
    imports: [MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, FormsModule],
    standalone: true
})
export class EmailLeadDialog {

    lead: Lead;

    constructor(
        private dialogRef: MatDialogRef<EmailLeadDialog>,
        @Inject(MAT_DIALOG_DATA) public data: Lead
    ) {
        this.lead = data;
    }

    emailForm = {
        from: '',
        to: '',
        subject: '',
        content: ''
    };

    closeDialog() {
        this.dialogRef.close();
    }

    sendEmail() {
        if (this.emailForm.to && this.emailForm.subject && this.emailForm.content) {
            this.dialogRef.close(true);
            return true;
        }
        this.dialogRef.close(false);
        return false;
    }


}