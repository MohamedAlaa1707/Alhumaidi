import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  type?: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  private readonly siteName = 'الحميدي للحوم';
  private readonly siteUrl = 'https://alhumaidi.com.sa';
  private readonly defaultImage = '/photos/logo.png';

  updateSeo(data: SeoData): void {
    const fullTitle = data.title.includes(this.siteName)
      ? data.title
      : `${data.title} | ${this.siteName}`;
    const canonicalUrl = this.buildUrl(data.path);
    const imageUrl = this.absoluteUrl(data.image || this.defaultImage);
    const type = data.type || 'website';

    this.title.setTitle(fullTitle);

    this.updateTag('name', 'description', data.description);
    this.updateTag('name', 'keywords', data.keywords || 'الحميدي, اللحوم, لحوم طازجة, موقع الحميدي, موقع للحوم, alhumaidi, meat, meat website, alhumaidi meat');
    this.updateTag('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    this.updateTag('property', 'og:locale', 'ar_SA');
    this.updateTag('property', 'og:type', type);
    this.updateTag('property', 'og:title', fullTitle);
    this.updateTag('property', 'og:description', data.description);
    this.updateTag('property', 'og:url', canonicalUrl);
    this.updateTag('property', 'og:site_name', this.siteName);
    this.updateTag('property', 'og:image', imageUrl);

    this.updateTag('name', 'twitter:card', 'summary_large_image');
    this.updateTag('name', 'twitter:title', fullTitle);
    this.updateTag('name', 'twitter:description', data.description);
    this.updateTag('name', 'twitter:image', imageUrl);

    this.updateCanonical(canonicalUrl);
    this.updateStructuredData({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: fullTitle,
      description: data.description,
      url: canonicalUrl,
      inLanguage: 'ar-SA',
      isPartOf: {
        '@type': 'WebSite',
        name: this.siteName,
        url: this.siteUrl
      }
    });
  }

  private updateTag(attribute: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attribute]: key, content });
  }

  private buildUrl(path = '/home'): string {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${this.siteUrl}${normalizedPath}`;
  }

  private absoluteUrl(path: string): string {
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }

    return `${this.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
  }

  private updateCanonical(url: string): void {
    let link = this.document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private updateStructuredData(data: Record<string, unknown>): void {
    const scriptId = 'route-structured-data';
    const existing = this.document.getElementById(scriptId);
    if (existing) {
      existing.remove();
    }

    const script = this.document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }
}
