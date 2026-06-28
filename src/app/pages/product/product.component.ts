import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css'],
})
export class ProductComponent {
  selectedCategory: string = 'all';

  categories = [
    { id: 'all', name: 'جميع اللحوم' },
    { id: 'beef', name: 'لحم بقري' },
    { id: 'lamb', name: 'لحم غنم' },
    { id: 'veal', name: 'لحم عجل' },
    { id: 'chicken', name: 'الدجاج' },
    { id: 'veg', name: 'خضروات وفاكهه' },
  ];

  products: Product[] = [
    {
      id: 1,
      name: 'لحم بقري كندوز',
      description: 'لحم بقري طازج من أجود الأنواع، مناسب للطبخ والشوي والسلق',
      image: '/photos/optimized/1.webp',
      category: 'beef',
    },
    {
      id: 2,
      name: 'ستيك لحم بقري',
      description: 'قطع ستيك فاخرة من صدر البقري، طرية وسهلة النضج',
      image: '/photos/optimized/2.webp',
      category: 'beef',
    },
    {
      id: 3,
      name: 'ريش بقري',
      description: 'ريش لحم بقري ممتازة، مثالية للشوي والفرن',
      image: '/photos/optimized/3.webp',
      category: 'beef',
    },
    {
      id: 4,
      name: 'لحم ضاني فخذ',
      description: 'لحم خروف طازج من الفخذ، طري ولذيذ للمناسبات والعزومات',
      image: '/photos/optimized/4.webp',
      category: 'lamb',
    },
    {
      id: 5,
      name: 'ريش ضاني',
      description: 'ريش خروف فاخرة، طعم لا يقاوم عند الشوي',
      image: '/photos/optimized/5.webp',
      category: 'lamb',
    },
    {
      id: 6,
      name: 'لحم عجل موزات',
      description: 'لحم عجل من الموزة، طري جداً ومناسب لجميع الطبخات',
      image: '/photos/optimized/6.webp',
      category: 'veal',
    },
    {
      id: 7,
      name: 'لحم بقري مفروم',
      description:
        'لحم بقري مفروم طازج يومياً، مثالي للكفتة والمحاشي والبولونيز',
      image: '/photos/optimized/7.webp',
      category: 'beef',
    },
    {
      id: 8,
      name: 'كبدة بقري',
      description: 'كبدة بقري طازجة، غنية بالحديد والبروتين',
      image: '/photos/optimized/8.webp',
      category: 'beef',
    },
    {
      id: 9,
      name: 'لحم ضاني رقبة',
      description: 'رقبة خروف طازجة، غنية بالطعم ومثالية للفتة والشوربة',
      image: '/photos/optimized/9.webp',
      category: 'lamb',
    },
    {
      id: 21,
      name: 'دجاج مجمد',
      description:
        'دجاج طبيعي مجمد بجودة عالية، يتميز بطعمه الطازج وقيمته الغذائية الكاملة ليكون خيارك المثالي للوجبات اليومية.',
      image: '/photos/products/41.jpg',
      category: 'chicken',
    },
    {
      id: 22,
      name: 'وراك مجمده',
      description:
        'وراك دجاج مجمدة ومقطعة بعناية، مثالية للشوي والطبخ بفضل قوامها الطري وسهولة تحضيرها.',
      image: '/photos/products/42.jpg',
      category: 'chicken',
    },
    {
      id: 23,
      name: 'صدور بانيه',
      description:
        'صدور دجاج بانيه متبلة ومحضرة بخبرة لتكون جاهزة للقلي المباشر، توفر لك طعماً مقرمشاً ولذيذاً يحبه الجميع.',
      image: '/photos/products/43.jpg',
      category: 'chicken',
    },
    {
      id: 24,
      name: 'دجاج مجمد فاخر',
      description:
        'دجاج مجمد منتقى بعناية لضمان أعلى معايير الجودة، جاهز ليمنحك تجربة طهي استثنائية ووجبة غنية بالنكهة.',
      image: '/photos/products/44.jpg',
      category: 'chicken',
    },
    {
      id: 12,
      name: 'بطاطس مجمده',
      description:
        'بطاطس مجمده فاخرة ومقطعة بعناية، مثالية للقلي السريع لتعطيك قرمشة ذهبية لا تقاوم في كل مرة.',
      image: '/photos/products/9.jpg',
      category: 'veg',
    },
    {
      id: 13,
      name: 'توت مشكل مجمد',
      description:
        'تشكيلة فاخرة من التوت الطبيعي المجمد، غني بالنكهات المنعشة والفوائد الصحية، مثالي لتحضير العصائر والحلويات الشهية.',
      image: '/photos/products/11.jpg',
      category: 'veg',
    },
    {
      id: 14,
      name: 'جوافة مجمده',
      description:
        'جوافة طازجة ومجمدة بعناية فائقة للحفاظ على قوامها الغني وطعمها الاستوائي الفريد، مثالية لعصائر منعشة وغنية بالفيتامينات.',
      image: '/photos/products/13.jpg',
      category: 'veg',
    },
    {
      id: 15,
      name: 'فاصوليا مجمده',
      description:
        'فاصوليا خضراء مجمده طبيعية، مقطعة بعناية وتحافظ على طعمها الطازج وقيمتها الغذائية لتجهيز وجبات سريعة وصحية.',
      image: '/photos/products/23.jpg',
      category: 'veg',
    },
    {
      id: 16,
      name: 'فراولة مجمده',
      description:
        'فراولة مجمده فاخرة، مختارة بعناية لحلاوتها الطبيعية ولونها الأحمر الزاهي، تضفي لمسة من السعادة واللذة على حلوياتك وعصائرك.',
      image: '/photos/products/26.jpg',
      category: 'veg',
    },
    {
      id: 17,
      name: 'مانجو مجمده',
      description:
        'مانجو مجمده بطعم استوائي غني لا يقاوم، محضرة بعناية للحفاظ على حلاوتها الطبيعية وقوامها الكريمي، مثالية للعصائر والحلويات.',
      image: '/photos/products/29.jpg',
      category: 'veg',
    },
    {
      id: 18,
      name: 'ملوخية مجمده',
      description:
        'ملوخية مجمده محضرة بعناية فائقة، مقطعة بدقة لضمان الطعم التقليدي الأصيل والقوام المثالي في كل طبخة.',
      image: '/photos/products/32.jpg',
      category: 'veg',
    },
    {
      id: 19,
      name: 'كرز مجمد',
      description:
        'كرز مجمد فاخر بلمسة من الانتعاش، يضفي فخامة وطعماً مميزاً على الحلويات والمشروبات، مختار بعناية لضمان جودته.',
      image: '/photos/products/39.jpg',
      category: 'veg',
    },
    {
      id: 20,
      name: 'خضار مجمد',
      description:
        'تشكيلة خضار مجمد متنوعة وغنية بالفيتامينات، سهلة التحضير ومناسبة لجميع أطباقك لتوفير وقتك وجهدك في المطبخ.',
      image: '/photos/products/40.jpg',
      category: 'veg',
    },
  ];

  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'all') {
      return this.products;
    }
    return this.products.filter((p) => p.category === this.selectedCategory);
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
  }
}
