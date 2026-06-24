import { Routes } from "@angular/router";
import { HomeComponent } from "./pages/home/home.component";
import { ContactUsComponent } from "./pages/contact us/contactUs.component";
import { ProductComponent } from "./pages/product/product.component";
import { AboutUsComponent } from "./pages/about us/aboutUs.component";
import { CommitmentsComponent } from "./pages/commitments/commitments.component";

export const routes: Routes = [
  { path: "", redirectTo: "home", pathMatch: "full" },
  {
    path: "home",
    component: HomeComponent,
    data: {
      seo: {
        title: "الحميدي للحوم الطازجة في السعودية",
        description:
          "موقع الحميدي للحوم الطازجة في السعودية. نقدم أجود أنواع اللحوم الطازجة والمبردة والمجمدة بأعلى معايير الجودة والنظافة وخدمة موثوقة.",
        keywords:
          "الحميدي, alhumaidi, اللحوم, لحوم طازجة, موقع الحميدي, موقع الحميدي للحوم, meat, meat website, alhumaidi meat website, موقع للحوم",
        path: "/home",
        image: "/photos/logo.png",
      },
    },
  },
  {
    path: "contactus",
    component: ContactUsComponent,
    data: {
      seo: {
        title: "تواصل معنا | الحميدي للحوم",
        description:
          "تواصل مع الحميدي للحوم للاستفسارات والطلبات وخدمة العملاء. يسعدنا الرد على جميع أسئلتك بسرعة واحترافية.",
        keywords:
          "تواصل معنا, الحميدي, info alhumaidi, contact alhumaidi, موقع الحميدي, شركة لحوم السعودية",
        path: "/contactus",
        image: "/photos/logo.png",
      },
    },
  },
  {
    path: "product",
    component: ProductComponent,
    data: {
      seo: {
        title: "منتجاتنا من اللحوم الطازجة | الحميدي",
        description:
          "اكتشف منتجات الحميدي من اللحوم الطازجة: لحم بقري، ضاني، عجل، ومنتجات مختارة بعناية يومياً من مصادر موثوقة.",
        keywords:
          "منتجات اللحوم, الحميدي للحوم, لحوم طازجة, لحم بقري, لحم ضاني, لحم عجل, meat, fresh meat, alhumaidi meat",
        path: "/product",
        image: "/photos/optimized/1.webp",
      },
    },
  },
  {
    path: "aboutus",
    component: AboutUsComponent,
    data: {
      seo: {
        title: "من نحن | الحميدي للحوم",
        description:
          "تعرف على الحميدي للحوم، خبرتنا وقيمنا والتزامنا بالجودة والثقة والشفافية في تقديم أفضل اللحوم الطازجة لعملائنا في السعودية.",
        keywords:
          "من نحن, الحميدي, شركة الحميدي, موقع الحميدي, اللحوم, alhumaidi, about alhumaidi meat",
        path: "/aboutus",
        image: "/photos/optimized/6.webp",
      },
    },
  },
  {
    path: "commitments",
    component: CommitmentsComponent,
    data: {
      seo: {
        title: "التزاماتنا | الحميدي للحوم",
        description:
          "التزام الحميدي للحوم بأعلى معايير الجودة وسلامة الغذاء والضوابط الشرعية والخدمة الموثوقة في جميع مراحل التوريد والتوزيع.",
        keywords:
          "التزاماتنا, جودة اللحوم, سلامة الغذاء, الحميدي, شركة لحوم, alhumaidi meat quality",
        path: "/commitments",
        image: "/photos/8.jpg",
      },
    },
  },
  { path: "**", redirectTo: "home" },
];
