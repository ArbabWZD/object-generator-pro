import Script from "next/script";
import { BlogGrid } from "@/components/blog-grid";
import { CategoryGrid } from "@/components/category-grid";
import { FAQSection } from "@/components/faq";
import { FeatureGrid } from "@/components/feature-grid";
import { HeroGenerator } from "@/components/hero-generator";
import { faqs } from "@/lib/data";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
};

export default function HomePage() {
  return (
    <>
      <Script
        id="faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <HeroGenerator />
      <FeatureGrid />
      <CategoryGrid />
      <BlogGrid />
      <FAQSection />
    </>
  );
}