import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { EMAIL_CONFIG } from '../config/email.config';

export interface ContactFormPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ContactEmailService {
  private readonly http = inject(HttpClient);

  sendContactMessage(payload: ContactFormPayload): Promise<void> {
    const endpoint = `https://formsubmit.co/ajax/${EMAIL_CONFIG.recipientEmail}`;

    return firstValueFrom(
      this.http.post<{ success?: string; message?: string }>(
        endpoint,
        {
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          subject: payload.subject,
          message: payload.message,
          _subject: `رسالة تواصل - ${payload.subject}`,
          _template: 'table',
          _captcha: 'false'
        },
        {
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json'
          }
        }
      )
    )
      .then((response) => {
        if (!response?.success) {
          throw new Error('تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.');
        }
      })
      .catch((error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          throw new Error('تعذر إرسال الرسالة. تحقق من الاتصال بالإنترنت وحاول مرة أخرى.');
        }

        throw error;
      });
  }
}
