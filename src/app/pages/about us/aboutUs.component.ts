import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

interface Feature {
  icon: string;
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: "app-aboutUs",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./aboutUs.component.html",
  styleUrls: ["./aboutUs.component.css"],
})
export class AboutUsComponent {
  features: Feature[] = [
    {
      icon: "🥩",
      title: "جودة فائقة",
      description:
        "نختار اللحوم بعناية فائقة من أفضل المصادر، ونضمن لك لحوم طازجة وعالية الجودة تليق بمائدتك وعائلتك",
      image: "/photos/optimized/1.webp",
    },
    {
      icon: "✨",
      title: "طازج يومياً",
      description:
        "نحرص على توفير لحوم طازجة كل يوم، مع الاهتمام بسلسلة التبريد والحفظ للحفاظ على النكهة والقيمة الغذائية",
      image: "/photos/optimized/4.webp",
    },
    {
      icon: "🛡️",
      title: "ثقة وشفافية",
      description:
        "جميع منتجاتنا مفحوصة ومعتمدة من الجهات الصحية، نؤمن بالشفافية الكاملة مع عملائنا في كل خطوة",
      image: "/photos/optimized/7.webp",
    },
  ];
}
