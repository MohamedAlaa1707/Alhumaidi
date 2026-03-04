import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Commitment {
  icon: string;
  title: string;
  description: string;
  details: string[];
  color: string;
}

interface Value {
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-commitments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './commitments.component.html',
  styleUrls: ['./commitments.component.css']
})
export class CommitmentsComponent {
  commitments: Commitment[] = [
    {
      icon: '🥩',
      title: 'الجودة العالية',
      description: 'نلتزم بتقديم أعلى معايير الجودة في كل قطعة لحم',
      details: [
        'اختيار دقيق للحوم من مصادر موثوقة',
        'فحص شامل لكل منتج قبل البيع',
        'ضمان طزاجة اللحوم يومياً'
      ],
      color: '#fdb417'
    },
    {
      icon: '🌿',
      title: 'الاستدامة البيئية',
      description: 'نحافظ على البيئة من خلال ممارسات مستدامة',
      details: [
        'التعاون مع مزارع محلية مستدامة',
        'تقليل الهدر والنفايات',
        'استخدام تغليف صديق للبيئة'
      ],
      color: '#4CAF50'
    },
    {
      icon: '🛡️',
      title: 'الصحة والسلامة',
      description: 'نضع صحة وسلامة عملائنا في المقام الأول',
      details: [
        'التزام كامل بمعايير الصحة والسلامة',
        'تخزين وحفظ آمن للمنتجات',
        'فحوصات دورية من الجهات المختصة'
      ],
      color: '#2196F3'
    },
    {
      icon: '🤝',
      title: 'الشفافية والأمانة',
      description: 'نؤمن بالشفافية التامة مع عملائنا',
      details: [
        'معلومات واضحة عن مصدر كل منتج',
        'أسعار عادلة وواضحة',
        'تواصل مفتوح وصادق مع العملاء'
      ],
      color: '#FF9800'
    },
    {
      icon: '🚚',
      title: 'خدمة متميزة',
      description: 'نسعى لتقديم أفضل تجربة للعملاء',
      details: [
        'خدمة عملاء متاحة ومتجاوبة',
        'توصيل سريع وآمن',
        'ضمان رضا العملاء'
      ],
      color: '#9C27B0'
    },
    {
      icon: '🇸🇦',
      title: 'دعم الرؤية السعودية 2030',
      description: 'نساهم في تحقيق أهداف رؤية المملكة',
      details: [
        'دعم المنتجات والموردين المحليين',
        'توفير فرص عمل للشباب السعودي',
        'المساهمة في الاقتصاد الوطني'
      ],
      color: '#4CAF50'
    }
  ];

  values: Value[] = [
    {
      icon: '⭐',
      title: 'التميز',
      description: 'نسعى دائماً لتقديم الأفضل'
    },
    {
      icon: '💚',
      title: 'المسؤولية',
      description: 'نتحمل مسؤوليتنا تجاه المجتمع والبيئة'
    },
    {
      icon: '🎯',
      title: 'الالتزام',
      description: 'نفي بوعودنا ونحترم التزاماتنا'
    },
    {
      icon: '🌟',
      title: 'الابتكار',
      description: 'نطور خدماتنا باستمرار'
    }
  ];
}
