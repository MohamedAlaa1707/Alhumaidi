import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ContactInfo {
  icon: string;
  title: string;
  details: string[];
  link?: string;
}

interface WorkingHour {
  day: string;
  hours: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-contactUs',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contactUs.component.html',
  styleUrls: ['./contactUs.component.css']
})
export class ContactUsComponent {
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
      details: ['الرياض، المملكة العربية السعودية', 'حي النموذجي، شارع الأمير محمد بن عبدالعزيز'],
      link: 'https://maps.google.com/?q=الرياض+حي+النموذجي+شارع+الأمير+محمد+بن+عبدالعزيز'
    },
    {
      icon: '📞',
      title: 'الهاتف',
      details: ['+966 11 234 5678', '+966 55 123 4567'],
      link: 'tel:+966112345678'
    },
    {
      icon: '📧',
      title: 'البريد الإلكتروني',
      details: ['info@butcher.sa', 'orders@butcher.sa'],
      link: 'mailto:info@butcher.sa'
    },
    {
      icon: '🕐',
      title: 'ساعات العمل',
      details: ['السبت - الخميس: 8:00 ص - 11:00 م', 'الجمعة: 4:00 م - 11:00 م']
    }
  ];

  workingHours: WorkingHour[] = [
    { day: 'السبت', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الأحد', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الإثنين', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الثلاثاء', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الأربعاء', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الخميس', hours: '8:00 ص - 11:00 م', isOpen: true },
    { day: 'الجمعة', hours: '4:00 م - 11:00 م', isOpen: true }
  ];

  onSubmit() {
    console.log('Form submitted:', this.contactForm);
    alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
    this.resetForm();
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
