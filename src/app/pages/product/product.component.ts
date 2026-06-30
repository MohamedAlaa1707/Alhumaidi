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
      id: 101,
      name: 'الفخذ الخلفي الهندي',
      description:
        'لحم بقري هندي فاخر من منطقة الفخذ الخلفي، يتميز بقوامه الطري ونكهته الغنية، مثالي لعمل الستيك والمشاوي.',
      image: '/photos/products/1.jpg',
      category: 'beef',
    },
    {
      id: 102,
      name: 'توب سايد بقر برازيلي',
      description:
        'قطع توب سايد بقري برازيلي عالية الجودة، تتميز بقلة الدهون وغناها بالبروتين، خيار مثالي للطبخات اليومية.',
      image: '/photos/products/2.jpg',
      category: 'beef',
    },
    {
      id: 103,
      name: 'لحم توب سايد بقري برازيلي',
      description:
        'لحم بقري برازيلي مختار بعناية من منطقة التوب سايد، يجمع بين الطراوة والطعم المميز، مثالي للتحمير والطبخ البطيء.',
      image: '/photos/products/3.jpg',
      category: 'beef',
    },
    {
      id: 104,
      name: 'فخذ كوارتر رول وسلايز هندي',
      description:
        'فخذ بقري هندي مقطع بعناية (كوارتر رول وسلايز)، جاهز للاستخدام في مختلف وصفات الطبخ، سهل التحضير وطعمه رائع.',
      image: '/photos/products/4.jpg',
      category: 'beef',
    },
    {
      id: 105,
      name: 'بوبي فيل هندي',
      description:
        'لحم عجل صغير هندي (بوبي فيل)، يتميز بطراوته الفائقة وطعمه الخفيف، مثالي للوصفات السريعة والأطباق الفاخرة.',
      image: '/photos/products/5.jpg',
      category: 'beef',
    },
    {
      id: 106,
      name: 'توب سايد بقر برازيلي',
      description:
        'قطعة توب سايد برازيلية ممتازة، مغذية ولذيذة، تناسب مختلف طرق الطبخ وتضمن لك وجبة غنية بالنكهة.',
      image: '/photos/products/6.jpg',
      category: 'beef',
    },
    {
      id: 107,
      name: 'رامب ستيك هندي',
      description:
        'شرائح رامب ستيك هندي، غنية بالطعم والقوام المثالي للشوي، لتمنحك تجربة ستيك لا تُنسى في كل مرة.',
      image: '/photos/products/7.jpg',
      category: 'beef',
    },
    {
      id: 108,
      name: 'شاك رول بقر برازيلي',
      description:
        'لحم شاك رول بقري برازيلي، يتميز بتداخل اللحم والدهون بشكل مثالي مما يعطيه طعماً لا يقاوم عند الطبخ ببطء.',
      image: '/photos/products/15.jpg',
      category: 'beef',
    },
    {
      id: 109,
      name: 'عكاوي بقر برازيلي',
      description:
        'عكاوي بقري برازيلي طازجة، مثالية لتحضير طاجن العكاوي الشهي الغني بالفوائد والشوربة اللذيذة.',
      image: '/photos/products/19.jpg',
      category: 'beef',
    },
    {
      id: 110,
      name: 'كبده بقر',
      description:
        'كبدة بقري طازجة ومغذية، غنية بالفيتامينات والمعادن، مثالية للتحمير السريع مع البصل والتوابل.',
      image: '/photos/products/28.jpg',
      category: 'beef',
    },
    {
      id: 111,
      name: 'كوارع بقر برازيلي',
      description:
        'كوارع بقري برازيلي نظيفة ومجهزة، مثالية لعمل شوربة الكوارع التقليدية المغذية والمفيدة للجسم.',
      image: '/photos/products/30.jpg',
      category: 'beef',
    },
    {
      id: 301,
      name: 'تندرلوين بقر برازيلي',
      description:
        'أجود قطع التندرلوين البقري البرازيلي، تتميز بطراوتها الفائقة وطعمه الغني الذي يذوب في الفم، مثالية للمناسبات الخاصة والستيك الفاخر.',
      image: '/photos/products/90.jpg',
      category: 'veal',
    },
    {
      id: 302,
      name: 'عجل باكستاني',
      description:
        'لحم عجل باكستاني طازج، معروف بجودته العالية وطعمه الأصيل، خيارك المثالي لطبخاتك التقليدية اللذيذة.',
      image: '/photos/products/91.jpg',
      category: 'veal',
    },
    {
      id: 303,
      name: 'فخذ عجل هندي',
      description:
        'لحم فخذ عجل هندي طازج ومختار بعناية، يتميز بقوام متماسك ونكهة غنية تضفي لمسة مميزة على جميع أطباقك.',
      image: '/photos/products/92.jpg',
      category: 'veal',
    },
    {
      id: 201,
      name: 'تيس باكستاني',
      description:
        'تيس باكستاني طازج، يتميز بطعمه المميز وقوامه الطري، خيار مثالي للمشاوي والولائم.',
      image: '/photos/products/10.jpg',
      category: 'lamb',
    },
    {
      id: 202,
      name: 'خروف باكستاني',
      description:
        'خروف باكستاني من أجود الأنواع، يتميز بلحم طري ونكهة غنية تضفي لمسة خاصة على أطباقك.',
      image: '/photos/products/11.jpg',
      category: 'lamb',
    },
    {
      id: 203,
      name: 'خروف بربري طازج',
      description:
        'خروف بربري طازج، يتميز بلحمه الغني بالعصارة والقوام المثالي للطبخ التقليدي والشوربات.',
      image: '/photos/products/12.jpg',
      category: 'lamb',
    },
    {
      id: 204,
      name: 'خروف سواكني طازج',
      description:
        'خروف سواكني طازج، معروف بطعمه الفريد وقوامه الطري، مثالي للطبخات والمناسبات العائلية.',
      image: '/photos/products/13.jpg',
      category: 'lamb',
    },
    {
      id: 205,
      name: 'خروف كامل 6 قطع',
      description:
        'خروف طازج مقطع إلى 6 قطع لسهولة التحضير، مثالي للمناسبات والعزومات الكبيرة.',
      image: '/photos/products/14.jpg',
      category: 'lamb',
    },
    {
      id: 206,
      name: 'فخذ غنم بالعظم استرالي',
      description:
        'فخذ غنم استرالي بالعظم، يضمن لك تجربة طعم غنية ومثالي للشوي في الفرن أو التحمير.',
      image: '/photos/products/20.jpg',
      category: 'lamb',
    },
    {
      id: 207,
      name: 'فخذ غنم بدون عظم استرالي',
      description:
        'فخذ غنم استرالي بدون عظم، سهل التقطيع والتحضير، مناسب للوصفات السريعة والأطباق الفاخرة.',
      image: '/photos/products/21.jpg',
      category: 'lamb',
    },
    {
      id: 208,
      name: 'لسان غنم',
      description:
        'لسان غنم طازج، يعتبر من أشهى وأرقى الأجزاء، مثالي للأطباق الخاصة والمقبلات.',
      image: '/photos/products/22.jpg',
      category: 'lamb',
    },
    {
      id: 209,
      name: 'لية غنم طازجة ومجمده',
      description:
        'لية غنم ذات طعم أصيل، تضفي نكهة لا تقاوم على المشاوي والطبخات التقليدية.',
      image: '/photos/products/23.jpg',
      category: 'lamb',
    },
    {
      id: 210,
      name: 'مخ غنم',
      description:
        'مخ غنم طازج، يتميز بقوامه الكريمي وطعمه الغني، خيار لمحبي المأكولات الفاخرة.',
      image: '/photos/products/24.jpg',
      category: 'lamb',
    },
    {
      id: 211,
      name: 'مقادم غنم',
      description:
        'مقادم غنم طازجة، مثالية لتحضير شوربة المقادم المغذية والمفيدة للجسم.',
      image: '/photos/products/25.jpg',
      category: 'lamb',
    },
    {
      id: 212,
      name: 'كبده غنم',
      description:
        'كبده غنم طازجة، غنية بالفيتامينات والمعادن، مثالية للتحمير السريع بلمسة شهية.',
      image: '/photos/products/29.jpg',
      category: 'lamb',
    },
    {
      id: 21,
      name: 'شاورما دجاج مجمده',
      description:
        'شاورما دجاج محضرة من أجود قطع الدجاج الطازجة ومتبلة بخلطة التوابل السرية، جاهزة للتحضير السريع لتمنحك طعم الشاورما الأصلي في منزلك.',
      image: '/photos/products/16.jpg',
      category: 'chicken',
    },
    {
      id: 22,
      name: 'صدر دجاج مجمد',
      description:
        'صدور دجاج مجمدة فاخرة، غنية بالبروتين وقليلة الدهون، خيارك الصحي والمثالي لمختلف الوصفات والاطباق اليومية.',
      image: '/photos/products/17.jpg',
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
      id: 15,
      name: 'فاصوليا مجمده',
      description:
        'فاصوليا خضراء مجمده طبيعية، مقطعة بعناية وتحافظ على طعمها الطازج وقيمتها الغذائية لتجهيز وجبات سريعة وصحية.',
      image: '/photos/products/38.jpg',
      category: 'veg',
    },
    {
      id: 20,
      name: 'خضار مجمد',
      description:
        'تشكيلة خضار مجمد متنوعة وغنية بالفيتامينات، سهلة التحضير ومناسبة لجميع أطباقك لتوفير وقتك وجهدك في المطبخ.',
      image: '/photos/products/37.jpg',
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
      id: 13,
      name: 'توت مشكل مجمد',
      description:
        'تشكيلة فاخرة من التوت الطبيعي المجمد، غني بالنكهات المنعشة والفوائد الصحية، مثالي لتحضير العصائر والحلويات الشهية.',
      image: '/photos/products/41.jpg',
      category: 'veg',
    },
    {
      id: 14,
      name: 'جوافة مجمده',
      description:
        'جوافة طازجة ومجمدة بعناية فائقة للحفاظ على قوامها الغني وطعمها الاستوائي الفريد، مثالية لعصائر منعشة وغنية بالفيتامينات.',
      image: '/photos/products/40.jpg',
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
      image: '/photos/products/43.jpg',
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
    // {
    //   id: 20,
    //   name: 'خضار مجمد',
    //   description:
    //     'تشكيلة خضار مجمد متنوعة وغنية بالفيتامينات، سهلة التحضير ومناسبة لجميع أطباقك لتوفير وقتك وجهدك في المطبخ.',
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
