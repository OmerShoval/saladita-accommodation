import type { Metadata } from "next";
import Site from "../components/Site";

export const metadata: Metadata = {
  title: "סדנת הגלישה בסלדיטה — 5–15 בדצמבר 2027",
  description: "הבית שלכם בסדנת הגלישה בסלדיטה, 5–15 בדצמבר 2027. וילה מודרנית ליד גל הלונגבורד הטוב ביותר במקסיקו — חמישה חדרים בלבד.",
  openGraph: {
    title: "סדנת הגלישה בסלדיטה — 5–15 בדצמבר 2027",
    description: "וילה מודרנית ליד גל הלונגבורד הטוב ביותר במקסיקו. חמישה חדרים בלבד.",
    images: ["/images/pool-aerial.jpg"],
  },
};

export default function HomeHe() {
  return <Site lang="he" />;
}
