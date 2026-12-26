import CTAButton from "@/components/CTAButton";
import { HeroShell } from "@/components/PageHero";
import { CHECK_PATH } from "@/lib/building-check";

export default function NotFound() {
  return (
    <HeroShell scene="today">
      <h1 className="pt-6 text-3xl font-black leading-tight md:text-5xl">העמוד הזה כבר לא קיים</h1>
      <p className="mt-4 max-w-[640px] text-base leading-8 md:text-xl md:leading-9">
        ייתכן שהקישור ישן או שהעמוד עבר. בודקים את הבניין שלכם, חוזרים לדף הבית או מתקשרים אלינו.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <CTAButton href={CHECK_PATH} size="lg">בדקו את הבניין שלכם</CTAButton>
        <CTAButton href="/" size="lg" variant="outline">לדף הבית</CTAButton>
      </div>
    </HeroShell>
  );
}
