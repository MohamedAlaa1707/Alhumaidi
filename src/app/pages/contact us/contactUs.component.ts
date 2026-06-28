import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ContactEmailService } from '../../core/services/contact-email.service';
import { formatSaudiPhoneLocal } from '../../core/validators/saudi-phone.validator';
import { SaudiPhoneValidatorDirective } from '../../shared/directives/saudi-phone-validator.directive';

interface ContactInfo {
  icon: string;
  title: string;
  details: string[];
  link?: string;
  detailLinks?: string[];
}

interface WorkingHour {
  day: string;
  hours: string;
  isOpen: boolean;
}

interface OfficeLocation {
  title: string;
  lat: number;
  lng: number;
  directionsUrl: string;
  safeEmbedUrl: SafeResourceUrl;
}

@Component({
  selector: 'app-contactUs',
  standalone: true,
  imports: [CommonModule, FormsModule, SaudiPhoneValidatorDirective],
  templateUrl: './contactUs.component.html',
  styleUrls: ['./contactUs.component.css']
})
export class ContactUsComponent implements OnInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly contactEmailService = inject(ContactEmailService);

  isSubmitting = false;
  submitSuccess = false;
  submitError = '';

  contactForm = {
    name: '',
    email: '',
    phone: '',
    subject: 'استفسار عام',
    message: ''
  };

  subjects = [
    'استفسار عام',
    'طلب أسعار',
    'شكوى أو اقتراح',
    'استفسار عن المنتجات',
    'أخرى'
  ];

  contactInfo: ContactInfo[] = [
    {
      icon: '📍',
      title: 'العنوان',
      details: ['الإدارة العامة : الدمام – المملكة العربية السعودية', 'فروعنا : الدمام – الرياض – جده']
    },
    {
      icon: '📞',
      title: 'الهاتف',
      details: ['هاتف الشركة : 0138177775', 'جوال الشركة : 0549300766'],
      detailLinks: ['tel:+966138177775', 'tel:+966549300766']
    },
    {
      icon: '📧',
      title: 'البريد الإلكتروني',
      details: ['customercare@alhumaidi.com.sa', 'info@alhumaidi.com.sa'],
      detailLinks: ['mailto:customercare@alhumaidi.com.sa', 'mailto:info@alhumaidi.com.sa']
    },
    {
      icon: '🕐',
      title: 'ساعات العمل',
      details: ['السبت - الخميس: 9:00 ص - 5:00 م', 'الجمعة: 9:00 ص - 11:00 ص']
    }
  ];

  officeLocations: OfficeLocation[] = [];

  workingHours: WorkingHour[] = [
    { day: 'السبت', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الأحد', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الإثنين', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الثلاثاء', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الأربعاء', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الخميس', hours: '9:00 ص - 5:00 م', isOpen: true },
    { day: 'الجمعة', hours: '9:00 ص - 11:00 ص', isOpen: true }
  ];

  ngOnInit(): void {
    this.officeLocations = [
      this.createOfficeLocation('موقع مستودع الرياض', 24.5642094, 46.7427745),
      this.createOfficeLocation('موقع مستودع جدة', 21.483268, 39.280443),
      this.createOfficeLocation('موقع مستودع الدمام', 26.370946, 50.044742),
      this.createOfficeLocation('موقع الادارة العامة', 26.451387, 50.078754)
    ];
  }

  getDetailLink(info: ContactInfo, index: number): string | undefined {
    return info.detailLinks?.[index] ?? info.link;
  }

  private createOfficeLocation(title: string, lat: number, lng: number): OfficeLocation {
    const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&hl=ar&z=15&output=embed`;
    return {
      title,
      lat,
      lng,
      directionsUrl: `https://maps.google.com/?q=${lat},${lng}`,
      safeEmbedUrl: this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl)
    };
  }

  onSubmit(): void {
    if (this.isSubmitting) {
      return;
    }

    this.submitSuccess = false;
    this.submitError = '';
    this.isSubmitting = true;

    this.contactEmailService
      .sendContactMessage({
        ...this.contactForm,
        phone: formatSaudiPhoneLocal(this.contactForm.phone)
      })
      .then(() => {
        this.submitSuccess = true;
        this.resetForm();
      })
      .catch((err: unknown) => {
        const message =
          err instanceof Error
            ? err.message
            : 'تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.';
        this.submitError = message;
      })
      .finally(() => {
        this.isSubmitting = false;
      });
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: 'استفسار عام',
      message: ''
    };
  }
}
