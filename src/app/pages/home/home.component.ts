import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { DomSanitizer, SafeHtml } from "@angular/platform-browser";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.css"],
})
export class HomeComponent implements OnInit, OnDestroy {
  constructor(private sanitizer: DomSanitizer) {}
  // Image Slider
  images: string[] = [
    "/photos/home-slider/1.webp",
    "/photos/home-slider/2.webp",
    "/photos/home-slider/3.webp",
    "/photos/home-slider/5.png",
    "/photos/home-slider/6.png",
    "/photos/home-slider/7.webp",
    "/photos/home-slider/8.jfif",
    "/photos/home-slider/9.jpg",
    "/photos/home-slider/10.webp",
    "/photos/home-slider/11.jpg",
    "/photos/home-slider/12.jpg",
    "/photos/home-slider/13.webp",
    "/photos/home-slider/14.webp",
    "/photos/home-slider/15.jpg",
    "/photos/home-slider/16.jpg",
    "/photos/home-slider/17.webp",
    "/photos/home-slider/18.webp",
    "/photos/home-slider/19.webp",
    "/photos/home-slider/20.jfif",
    "/photos/home-slider/21.jfif",
    "/photos/home-slider/22.jpg",
    "/photos/home-slider/23.jpg",
    "/photos/home-slider/25.jfif",
    "/photos/home-slider/26.jfif",
    "/photos/home-slider/27.jpg",
    "/photos/home-slider/28.jfif",
    "/photos/home-slider/29.jpg",
    "/photos/home-slider/30.jpeg",
    "/photos/home-slider/31.jpg",
    "/photos/home-slider/32.jpg",
    "/photos/home-slider/33.jpg",
    "/photos/home-slider/34.jpg",
    "/photos/home-slider/35.jpg",
    "/photos/home-slider/36.png",
    "/photos/home-slider/37.webp",
    "/photos/home-slider/38.jpg",
    "/photos/home-slider/39.jfif",
    "/photos/home-slider/41.jpg",
    "/photos/home-slider/42.jpg",
    "/photos/home-slider/43.jpg",
    "/photos/home-slider/44.jpg",
    "/photos/home-slider/45.jpg",
    "/photos/home-slider/46.webp",
    "/photos/home-slider/47.webp",
    "/photos/home-slider/48.webp",
    "/photos/home-slider/49.webp",
    "/photos/home-slider/50.jpg",
    "/photos/home-slider/51.png",
    "/photos/home-slider/52.jpg",
    "/photos/home-slider/53.jpg",
    "/photos/home-slider/54.jpg",
    "/photos/home-slider/55.jpg",
    "/photos/home-slider/56.jpg",
    "/photos/home-slider/57.jpg",
    "/photos/home-slider/58.jpg",
    "/photos/home-slider/59.jpg",
    "/photos/home-slider/60.jpg",
    "/photos/home-slider/61.jpg",
    "/photos/home-slider/62.webp",
  ];
  currentIndex: number = 0;
  private intervalId: any;

  // Categories Slider
  categories: Array<{ name: string; icon: SafeHtml }> = [];

  private rawCategories = [
    {
      name: "لحم الماعز",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M48,12c-2,0-4,1-5,2l-3-4c-1-1-2-2-4-2h-8c-2,0-3,1-4,2l-3,4c-1-1-3-2-5-2c-4,0-8,4-8,8c0,2,1,4,2,6l-2,4c-1,2-1,4,0,6l4,8v10c0,2,2,4,4,4h6c2,0,4-2,4-4v-4h12v4c0,2,2,4,4,4h6c2,0,4-2,4-4V36l4-8c1-2,1-4,0-6l-2-4c1-2,2-4,2-6C56,16,52,12,48,12z M20,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S22.2,28,20,28z M44,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S46.2,28,44,28z"/></svg>',
    },
    {
      name: "لحم الضأن",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,20c-2-2-4-4-8-4c-2,0-4,0-6,2c-2-2-4-2-6-2s-4,0-6,2c-2-2-4-2-6-2c-4,0-6,2-8,4c-4,2-6,6-6,12c0,8,4,14,10,16v4c0,2,2,4,4,4h24c2,0,4-2,4-4v-4c6-2,10-8,10-16C58,26,56,22,52,20z M24,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S26.2,30,24,30z M40,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S42.2,30,40,30z"/></svg>',
    },
    {
      name: "لحم البقر",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,18c-2-4-6-6-10-6c-2,0-3,0-4,1V10c0-2-2-4-4-4h-12c-2,0-4,2-4,4v3c-1-1-2-1-4-1c-4,0-8,2-10,6c-4,2-6,8-6,14c0,10,8,18,18,20v4c0,2,2,4,4,4h16c2,0,4-2,4-4v-4c10-2,18-10,18-20C62,26,60,20,56,18z M22,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S24.2,32,22,32z M32,40c-2.2,0-4-1.8-4-4h8C36,38.2,34.2,40,32,40z M42,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S44.2,32,42,32z"/></svg>',
    },
    {
      name: "لحم الجمل",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M58,32c0-4-2-8-6-10v-6c0-4-4-8-8-8c-2,0-4,1-6,2c-2-1-4-2-6-2s-4,1-6,2c-2-1-4-2-6-2c-4,0-8,4-8,8v6c-4,2-6,6-6,10c0,4,2,8,4,10l-2,6c0,2,0,4,2,4h8l2-8h20l2,8h8c2,0,2-2,2-4l-2-6C56,40,58,36,58,32z M20,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S22.2,30,20,30z M44,30c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S46.2,30,44,30z"/></svg>',
    },
    {
      name: "الدواجن",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M50,16c-2-4-6-6-10-6c-2,0-4,1-6,2h-4c-2-1-4-2-6-2c-4,0-8,2-10,6c-4,2-8,8-8,16c0,6,4,12,8,14l-2,6c0,2,2,4,4,4h6l2-6h16l2,6h6c2,0,4-2,4-4l-2-6c4-2,8-8,8-14C58,24,54,18,50,16z M24,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S26.2,28,24,28z M32,38l-4-8h8L32,38z M40,28c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S42.2,28,40,28z"/></svg>',
    },
    {
      name: "لحم الأرانب",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,28c0-6-4-12-10-14V8c0-2-2-4-4-4c-2,0-4,2-4,4v2h-4V8c0-2-2-4-4-4c-2,0-4,2-4,4v6c-6,2-10,8-10,14c-4,2-6,6-6,10c0,6,4,10,8,12v6c0,2,2,4,4,4h24c2,0,4-2,4-4v-6c4-2,8-6,8-12C58,34,56,30,52,28z M24,34c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S26.2,34,24,34z M40,34c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S42.2,34,40,34z"/></svg>',
    },
    {
      name: "لحم البط",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M54,24c-2-6-8-12-16-12c-4,0-8,2-10,4c-2-2-6-4-10-4c-6,0-12,6-14,12c-2,4-2,8,0,12l4,8v8c0,2,2,4,4,4h8c2,0,4-2,4-4v-2h16v2c0,2,2,4,4,4h8c2,0,4-2,4-4v-8l4-8C56,32,56,28,54,24z M20,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S22.2,32,20,32z M32,40l-6-8h12L32,40z M44,32c-2.2,0-4-1.8-4-4s1.8-4,4-4s4,1.8,4,4S46.2,32,44,32z"/></svg>',
    },
    {
      name: "لحم الحمام",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,20c-4-6-10-8-16-8c-4,0-8,2-12,4c-4-2-8-4-12-4c-4,0-8,4-8,8c0,2,2,6,4,8l-2,4c-2,4,0,8,2,10l6,6v8c0,2,2,4,4,4h6l2-4h16l2,4h6c2,0,4-2,4-4v-8l6-6c2-2,4-6,2-10l-2-4C56,26,56,24,52,20z M18,28c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S19.7,28,18,28z M46,28c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S47.7,28,46,28z"/></svg>',
    },
    {
      name: "اللحوم المجمدة",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,14H12c-4,0-6,2-6,6v28c0,4,2,6,6,6h40c4,0,6-2,6-6V20C58,16,56,14,52,14z M32,46c-8,0-14-6-14-14s6-14,14-14s14,6,14,14S40,46,32,46z M32,22c-6,0-10,4-10,10s4,10,10,10s10-4,10-10S38,22,32,22z M32,38c-4,0-6-2-6-6s2-6,6-6s6,2,6,6S36,38,32,38z"/></svg>',
    },
    {
      name: "الكبدة",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M54,20c-4-6-12-10-22-10S14,14,10,20c-4,4-6,10-6,16c0,10,8,18,18,20c4,2,8,2,10,2s6,0,10-2c10-2,18-10,18-20C60,30,58,24,54,20z M32,48c-10,0-18-8-18-16c0-6,4-12,10-14c2,4,6,6,8,6s6-2,8-6c6,2,10,8,10,14C50,40,42,48,32,48z"/></svg>',
    },
    {
      name: "الممبار",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M52,12H12c-4,0-8,4-8,8v24c0,4,4,8,8,8h40c4,0,8-4,8-8V20C60,16,56,12,52,12z M32,48c-10,0-18-6-18-16s8-16,18-16s18,6,18,16S42,48,32,48z M32,20c-8,0-14,6-14,12s6,12,14,12s14-6,14-12S40,20,32,20z M32,40c-4,0-8-4-8-8s4-8,8-8s8,4,8,8S36,40,32,40z"/></svg>',
    },
    {
      name: "السجق",
      icon: '<svg viewBox="0 0 64 64" fill="currentColor"><path d="M56,24c0-6-4-10-10-10H18c-6,0-10,4-10,10c-4,2-6,6-6,10s2,8,6,10c0,6,4,10,10,10h28c6,0,10-4,10-10c4-2,6-6,6-10S60,26,56,24z M46,40H18c-2,0-4-2-4-4V28c0-2,2-4,4-4h28c2,0,4,2,4,4v8C50,38,48,40,46,40z"/></svg>',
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
    { name: "Partner 1", image: "/photos/partner-1.jpeg" },
    { name: "Partner 2", image: "/photos/partner-2.jpeg" },
    { name: "Partner 3", image: "/photos/partner-3.jpeg" },
    { name: "Partner 4", image: "/photos/partner-4.jpeg" },
    { name: "Partner 5", image: "/photos/partner-5.jpeg" },
    { name: "Partner 6", image: "/photos/partner-6.jpeg" },
    { name: "Partner 7", image: "/photos/partner-7.jpeg" },
    { name: "Partner 8", image: "/photos/partner-8.jpeg" },
    { name: "Partner 9", image: "/photos/partner-9.jpeg" },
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
