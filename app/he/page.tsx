import type { Metadata } from "next";
import Site from "../components/Site";

export const metadata: Metadata = {
  title: "סדנאות הגלישה בסלדיטה — 16–26 בנובמבר ו־1–11 בדצמבר 2027",
  description: "הבית שלכם בסדנאות הגלישה בסלדיטה, 16–26 בנובמבר ו־1–11 בדצמבר 2027. וילה מודרנית ליד גל הלונגבורד הטוב ביותר במקסיקו — ארבעה חדרי אורחים בלבד.",
  openGraph: {
    title: "סדנאות הגלישה בסלדיטה — 16–26 בנובמבר ו־1–11 בדצמבר 2027",
    description: "וילה מודרנית ליד גל הלונגבורד הטוב ביותר במקסיקו. ארבעה חדרי אורחים בלבד.",
    images: ["/images/pool-aerial.jpg"],
  },
};

export default function HomeHe() {
  return <Site lang="he" />;
}
