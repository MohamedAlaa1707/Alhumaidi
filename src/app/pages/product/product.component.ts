import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

interface Product {
  id: number;
  name: string;
  description: string;
  image: string;
  category: string;
}

@Component({
  selector: "app-product",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./product.component.html",
  styleUrls: ["./product.component.css"],
})
export class ProductComponent {
  selectedCategory: string = "all";

  categories = [
    { id: "all", name: "جميع اللحوم" },
    { id: "beef", name: "لحم بقري" },
    { id: "lamb", name: "لحم ضاني" },
    { id: "veal", name: "لحم عجل" },
  ];

  products: Product[] = [
    {
      id: 1,
      name: "لحم بقري كندوز",
      description: "لحم بقري طازج من أجود الأنواع، مناسب للطبخ والشوي والسلق",
      image: "/photos/optimized/1.webp",
      category: "beef",
    },
    {
      id: 2,
      name: "ستيك لحم بقري",
      description: "قطع ستيك فاخرة من صدر البقري، طرية وسهلة النضج",
      image: "/photos/optimized/2.webp",
      category: "beef",
    },
    {
      id: 3,
      name: "ريش بقري",
      description: "ريش لحم بقري ممتازة، مثالية للشوي والفرن",
      image: "/photos/optimized/3.webp",
      category: "beef",
    },
    {
      id: 4,
      name: "لحم ضاني فخذ",
      description: "لحم خروف طازج من الفخذ، طري ولذيذ للمناسبات والعزومات",
      image: "/photos/optimized/4.webp",
      category: "lamb",
    },
    {
      id: 5,
      name: "ريش ضاني",
      description: "ريش خروف فاخرة، طعم لا يقاوم عند الشوي",
      image: "/photos/optimized/5.webp",
      category: "lamb",
    },
    {
      id: 6,
      name: "لحم عجل موزات",
      description: "لحم عجل من الموزة، طري جداً ومناسب لجميع الطبخات",
      image: "/photos/optimized/6.webp",
      category: "veal",
    },
    {
      id: 7,
      name: "لحم بقري مفروم",
      description:
        "لحم بقري مفروم طازج يومياً، مثالي للكفتة والمحاشي والبولونيز",
      image: "/photos/optimized/7.webp",
      category: "beef",
    },
    {
      id: 8,
      name: "كبدة بقري",
      description: "كبدة بقري طازجة، غنية بالحديد والبروتين",
      image: "/photos/optimized/8.webp",
      category: "beef",
    },
    {
      id: 9,
      name: "لحم ضاني رقبة",
      description: "رقبة خروف طازجة، غنية بالطعم ومثالية للفتة والشوربة",
      image: "/photos/optimized/9.webp",
      category: "lamb",
    },
  ];

  get filteredProducts(): Product[] {
    if (this.selectedCategory === "all") {
      return this.products;
    }
    return this.products.filter((p) => p.category === this.selectedCategory);
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
  }
}
