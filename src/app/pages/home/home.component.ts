import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(private sanitizer: DomSanitizer) {}
  // Image Slider
  images: string[] = [
    '/photos/home-slider/1.webp',
    '/photos/home-slider/2.webp',
    '/photos/home-slider/3.webp',
    '/photos/home-slider/5.png',
    '/photos/home-slider/6.png',
    '/photos/home-slider/7.webp',
    '/photos/home-slider/8.jfif',
    '/photos/home-slider/9.jpg',
    '/photos/home-slider/10.webp',
    '/photos/home-slider/11.jpg',
    '/photos/home-slider/12.jpg',
    '/photos/home-slider/13.webp',
    '/photos/home-slider/14.webp',
    '/photos/home-slider/15.jpg',
    '/photos/home-slider/16.jpg',
    '/photos/home-slider/17.webp',
    '/photos/home-slider/18.webp',
    '/photos/home-slider/19.webp',
    '/photos/home-slider/20.jfif',
    '/photos/home-slider/21.jfif',
    '/photos/home-slider/22.jpg',
    '/photos/home-slider/23.jpg',
    '/photos/home-slider/25.jfif',
    '/photos/home-slider/26.jfif',
    '/photos/home-slider/27.jpg',
    '/photos/home-slider/28.jfif',
    '/photos/home-slider/29.jpg',
    '/photos/home-slider/30.jpeg',
    '/photos/home-slider/31.jpg',
    '/photos/home-slider/32.jpg',
    '/photos/home-slider/33.jpg',
    '/photos/home-slider/34.jpg',
    '/photos/home-slider/35.jpg',
    '/photos/home-slider/36.png',
    '/photos/home-slider/37.webp',
    '/photos/home-slider/38.jpg',
    '/photos/home-slider/39.jfif',
    '/photos/home-slider/41.jpg',
    '/photos/home-slider/42.jpg',
    '/photos/home-slider/43.jpg',
    '/photos/home-slider/44.jpg',
    '/photos/home-slider/45.jpg',
    '/photos/home-slider/46.webp',
    '/photos/home-slider/47.webp',
    '/photos/home-slider/48.webp',
    '/photos/home-slider/49.webp',
    '/photos/home-slider/50.jpg',
    '/photos/home-slider/51.png',
    '/photos/home-slider/52.jpg',
    '/photos/home-slider/53.jpg',
    '/photos/home-slider/54.jpg',
    '/photos/home-slider/55.jpg',
    '/photos/home-slider/56.jpg',
    '/photos/home-slider/57.jpg',
    '/photos/home-slider/58.jpg',
    '/photos/home-slider/59.jpg',
    '/photos/home-slider/60.jpg',
    '/photos/home-slider/61.jpg',
    '/photos/home-slider/62.webp',
  ];
  currentIndex: number = 0;
  private intervalId: any;

  // Categories Slider
  categories: Array<{ name: string; icon: SafeHtml }> = [];

  private rawCategories = [
    {
      name: 'اللحوم الطازجة',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,18c-2-4-6-6-10-6c-2,0-3,0-4,1V10c0-2-2-4-4-4h-12c-2,0-4,2-4,4v3c-1-1-2-1-4-1c-4,0-8,2-10,6c-4,2-6,8-6,14c0,10,8,18,18,20v4c0,2,2,4,4,4h16c2,0,4-2,4-4v-4c10-2,18-10,18-20C62,26,60,20,56,18z M22,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S24.2,32,22,32z M32,40c-2.2,0-4-1.8-4-4h8C36,38.2,34.2,40,32,40z M42,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S44.2,32,42,32z"/></svg>',
    },
    {
      name: 'اللحوم المبردة',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,18c-2-4-6-6-10-6c-2,0-3,0-4,1V10c0-2-2-4-4-4h-12c-2,0-4,2-4,4v3c-1-1-2-1-4-1c-4,0-8,2-10,6c-4,2-6,8-6,14c0,10,8,18,18,20v4c0,2,2,4,4,4h16c2,0,4-2,4-4v-4c10-2,18-10,18-20C62,26,60,20,56,18z M22,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S24.2,32,22,32z M32,40c-2.2,0-4-1.8-4-4h8C36,38.2,34.2,40,32,40z M42,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S44.2,32,42,32z"/></svg>',
    },
    {
      name: 'اللحوم المجمده',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,14H12c-4,0-6,2-6,6v28c0,4,2,6,6,6h40c4,0,6-2,6-6V20C58,16,56,14,52,14z M32,46c-8,0-14-6-14-14s6-14,14-14s14,6,14,14S40,46,32,46z M32,22c-6,0-10,4-10,10s4,10,10,10s10-4,10-10S38,22,32,22z M32,38c-4,0-6-2-6-6s2-6,6-6s6,2,6,6S36,38,32,38z"/></svg>',
    },
    {
      name: 'لحم بقري',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,18c-2-4-6-6-10-6c-2,0-3,0-4,1V10c0-2-2-4-4-4h-12c-2,0-4,2-4,4v3c-1-1-2-1-4-1c-4,0-8,2-10,6c-4,2-6,8-6,14c0,10,8,18,18,20v4c0,2,2,4,4,4h16c2,0,4-2,4-4v-4c10-2,18-10,18-20C62,26,60,20,56,18z M22,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S24.2,32,22,32z M32,40c-2.2,0-4-1.8-4-4h8C36,38.2,34.2,40,32,40z M42,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S44.2,32,42,32z"/></svg>',
    },
    {
      name: 'لحم غنم',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,20c-2-2-4-4-8-4c-2,0-4,0-6,2c-2-2-4-2-6-2s-4,0-6,2c-2-2-4-2-6-2c-4,0-6,2-8,4c-4,2-6,6-6,12c0,8,4,14,10,16v4c0,2,2,4,4,4h24c2,0,4-2,4-4v-4c6-2,10-8,10-16C58,26,56,22,52,20z M24,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S26.2,30,24,30z M40,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S42.2,30,40,30z"/></svg>',
    },
    {
      name: 'لحم عجل',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,16c-2-4-6-6-10-6c-2,0-3,0-4,1V8c0-2-2-4-4-4h-12c-2,0-4,2-4,4v3c-1-1-2-1-4-1c-4,0-8,2-10,6c-4,2-6,8-6,14c0,10,8,18,18,20v4c0,2,2,4,4,4h16c2,0,4-2,4-4v-4c10-2,18-10,18-20C62,24,60,18,56,16z M22,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S24.2,30,22,30z M32,38c-2.2,0-4-1.8-4-4h8C36,36.2,34.2,38,32,38z M42,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S44.2,30,42,30z"/></svg>',
    },
    {
      name: 'الدجاج',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M50,16c-2-4-6-6-10-6c-2,0-4,1-6,2h-4c-2-1-4-2-6-2c-4,0-8,2-10,6c-4,2-8,8-8,16c0,6,4,12,8,14l-2,6c0,2,2,4,4,4h6l2-6h16l2,6h6c2,0,4-2,4-4l-2-6c4-2,8-8,8-14C58,24,54,18,50,16z M24,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S26.2,28,24,28z M32,38l-4-8h8L32,38z M40,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S42.2,28,40,28z"/></svg>',
    },
    {
      name: 'خضروات وفاكهة',
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M32,8c-4,0-8,2-10,4c-2-2-6-4-10-4c-4,0-8,4-8,8c0,2,2,6,4,8l-2,4c-2,4,0,8,2,10l6,6v8c0,2,2,4,4,4h6l2-4h16l2,4h6c2,0,4-2,4-4v-8l6-6c2-2,4-6,2-10l-2-4c2-2,4-6,4-8c0-4-4-8-8-8c-4,0-8,2-10,4C40,10,36,8,32,8z M18,20c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S19.7,20,18,20z M32,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S34.2,28,32,28z M46,20c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S47.7,20,46,20z"/></svg>',
    },
  ];

  categoryOffset: number = 0;
  currentCategoryPage: number = 0;
  itemsPerPage: number = 5;
  itemWidth: number = 150;
  private categoryIntervalId: any;
  isAnimating: boolean = false;

  // Partners Slider
  partners: Array<{ name: string; image: string }> = [
    { name: 'Partner 1', image: '/photos/partner-1.jpeg' },
    { name: 'Partner 2', image: '/photos/partner-2.jpeg' },
    { name: 'Partner 3', image: '/photos/partner-3.jpeg' },
    { name: 'Partner 4', image: '/photos/partner-4.jpeg' },
    { name: 'Partner 5', image: '/photos/partner-5.jpeg' },
    { name: 'Partner 6', image: '/photos/partner-6.jpeg' },
    { name: 'Partner 7', image: '/photos/partner-7.jpeg' },
    { name: 'Partner 8', image: '/photos/partner-8.jpeg' },
    { name: 'Partner 9', image: '/photos/partner-9.jpeg' },
    { name: 'Partner 10', image: '/photos/10.GIF' },
    { name: 'Partner 11', image: '/photos/11.GIF' },
  ];
  currentPartnerPage: number = 0;
  partnersPerPage: number = 5;
  private partnerIntervalId: any;
  isPartnerAnimating: boolean = false;

  get partnerDots(): number[] {
    const totalPages = Math.ceil(this.partners.length / this.partnersPerPage);
    return Array(totalPages).fill(0);
  }

  get categoryDots(): number[] {
    const totalPages = Math.ceil(this.categories.length / this.itemsPerPage);
    return Array(totalPages).fill(0);
  }

  ngOnInit(): void {
    // Sanitize category icons
    this.categories = this.rawCategories.map((cat) => ({
      name: cat.name,
      icon: this.sanitizer.bypassSecurityTrustHtml(cat.icon),
    }));

    this.startAutoSlide();
    this.startCategoryAutoSlide();
    this.startPartnerAutoSlide();
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
    this.stopCategoryAutoSlide();
    this.stopPartnerAutoSlide();
  }

  // Image Slider Methods
  startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 2000);
  }

  stopAutoSlide(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevSlide(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  goToSlide(index: number): void {
    this.currentIndex = index;
  }

  // Category Slider Methods - Infinite Loop
  startCategoryAutoSlide(): void {
    this.categoryIntervalId = setInterval(() => {
      this.nextCategory();
    }, 3000);
  }

  stopCategoryAutoSlide(): void {
    if (this.categoryIntervalId) {
      clearInterval(this.categoryIntervalId);
    }
  }

  nextCategory(): void {
    if (this.isAnimating) return;
    this.isAnimating = true;

    // Move first item to end for infinite loop effect
    const firstItem = this.categories.shift();
    if (firstItem) {
      this.categories.push(firstItem);
    }
    this.currentCategoryPage =
      (this.currentCategoryPage + 1) % this.categoryDots.length;

    setTimeout(() => {
      this.isAnimating = false;
    }, 600);
  }

  prevCategory(): void {
    if (this.isAnimating) return;
    this.isAnimating = true;

    // Move last item to beginning for infinite loop effect
    const lastItem = this.categories.pop();
    if (lastItem) {
      this.categories.unshift(lastItem);
    }
    this.currentCategoryPage =
      (this.currentCategoryPage - 1 + this.categoryDots.length) %
      this.categoryDots.length;

    setTimeout(() => {
      this.isAnimating = false;
    }, 600);
  }

  goToCategoryPage(page: number): void {
    this.currentCategoryPage = page;
  }

  // Partner Slider Methods - Infinite Loop
  startPartnerAutoSlide(): void {
    this.partnerIntervalId = setInterval(() => {
      this.nextPartner();
    }, 3000);
  }

  stopPartnerAutoSlide(): void {
    if (this.partnerIntervalId) {
      clearInterval(this.partnerIntervalId);
    }
  }

  nextPartner(): void {
    if (this.isPartnerAnimating) return;
    this.isPartnerAnimating = true;

    // Move first item to end for infinite loop effect
    const firstItem = this.partners.shift();
    if (firstItem) {
      this.partners.push(firstItem);
    }
    this.currentPartnerPage =
      (this.currentPartnerPage + 1) % this.partnerDots.length;

    setTimeout(() => {
      this.isPartnerAnimating = false;
    }, 600);
  }

  prevPartner(): void {
    if (this.isPartnerAnimating) return;
    this.isPartnerAnimating = true;

    // Move last item to beginning for infinite loop effect
    const lastItem = this.partners.pop();
    if (lastItem) {
      this.partners.unshift(lastItem);
    }
    this.currentPartnerPage =
      (this.currentPartnerPage - 1 + this.partnerDots.length) %
      this.partnerDots.length;

    setTimeout(() => {
      this.isPartnerAnimating = false;
    }, 600);
  }

  goToPartnerPage(page: number): void {
    this.currentPartnerPage = page;
  }
}
