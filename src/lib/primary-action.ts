import { ADRK_BUTTON_TEXT, ADRK_BUTTON_URL } from "@/lib/adrk";
import { CHECK_PATH } from "@/lib/building-check";
import { opensBuildingCheck, pageKind } from "@/lib/page-kind";

export type PageAction = { href: string; label: string };

/**
 * The main button of a page: the building check for urban renewal, the form on
 * the page (`#lead`) for sellers and developers, ADRK for mamad, /contact elsewhere.
 */
export function primaryAction(path: string): PageAction {
  switch (pageKind(path)) {
    case "urban":
      return opensBuildingCheck(path)
        ? { href: CHECK_PATH, label: "בדקו את הבניין שלכם" }
        : { href: "#lead", label: "השאירו פרטים" };
    case "mamad":
      return { href: ADRK_BUTTON_URL, label: ADRK_BUTTON_TEXT };
    default:
      return { href: "/contact", label: "השאירו פרטים" };
  }
}
