import React, { useEffect } from "react";

export interface ProductReviewSchemaProps {
  productName: string;
  category: string;
  brand?: string;
  description?: string;
  sku?: string;
  priceUSD?: number;
  ratingValue?: number | string;
  reviewCount?: number | string;
  reviewTitle?: string;
  reviewBody?: string;
  authorName?: string;
  pros?: string[];
  cons?: string[];
  canonicalUrl?: string;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faqs?: Array<{ question: string; answer: string }>;
}

export const ProductReviewSchemaInjector: React.FC<ProductReviewSchemaProps> = ({
  productName,
  category,
  brand = "Editorial Benchmark Labs",
  description,
  sku,
  priceUSD,
  ratingValue = "4.8",
  reviewCount = "128",
  reviewTitle = "Hardware Review",
  reviewBody = "Key verdict and findings: Thoroughly lab-tested against strict hardware benchmarks, thermal stress, and long-term battery performance standards.",
  authorName = "Editorial Research Board",
  pros,
  cons,
  canonicalUrl = "https://productreviews.review/",
  breadcrumbs,
  faqs
}) => {
  useEffect(() => {
    if (typeof document === "undefined") return;

    const scriptId = "dynamic-product-review-schema";
    let existingScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!existingScript) {
      existingScript = document.createElement("script");
      existingScript.id = scriptId;
      existingScript.type = "application/ld+json";
      document.head.appendChild(existingScript);
    }

    const defaultBreadcrumbs = breadcrumbs || [
      { name: "Home", url: "https://productreviews.review/" },
      { name: category, url: "https://productreviews.review/#featured-products" },
      { name: productName, url: canonicalUrl }
    ];

    const breadcrumbListSchema = {
      "@type": "BreadcrumbList",
      itemListElement: defaultBreadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url
      }))
    };

    const positiveNotesList = (pros && pros.length > 0 ? pros : ["Lab-tested benchmarks", "Hardware evidence-based verdict"]).map(
      (note, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: note
      })
    );

    const negativeNotesList = (cons || []).map((note, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: note
    }));

    const productSchema: Record<string, any> = {
      "@type": "Product",
      name: productName,
      category,
      description: description || reviewBody,
      ...(sku ? { sku } : {}),
      brand: {
        "@type": "Brand",
        name: brand
      },
      review: {
        "@type": "Review",
        name: reviewTitle,
        reviewBody,
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(ratingValue),
          bestRating: "5",
          worstRating: "1"
        },
        author: {
          "@type": "Organization",
          name: authorName
        },
        positiveNotes: {
          "@type": "ItemList",
          itemListElement: positiveNotesList
        },
        ...(negativeNotesList.length > 0
          ? {
              negativeNotes: {
                "@type": "ItemList",
                itemListElement: negativeNotesList
              }
            }
          : {})
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(ratingValue),
        reviewCount: String(reviewCount),
        bestRating: "5",
        worstRating: "1"
      },
      ...(priceUSD
        ? {
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: "USD",
              lowPrice: String(priceUSD),
              availability: "https://schema.org/InStock",
              url: canonicalUrl
            }
          }
        : {})
    };

    const speakableSchema = {
      "@type": "WebPage",
      name: productName,
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: ["h1", "article p"]
      },
      url: canonicalUrl
    };

    const schemaGraph: any[] = [breadcrumbListSchema, productSchema, speakableSchema];

    if (faqs && faqs.length > 0) {
      schemaGraph.push({
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer
          }
        }))
      });
    }

    existingScript.textContent = JSON.stringify(
      { "@context": "https://schema.org", "@graph": schemaGraph },
      null,
      2
    );

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, [
    productName,
    category,
    brand,
    description,
    sku,
    priceUSD,
    ratingValue,
    reviewCount,
    reviewTitle,
    reviewBody,
    authorName,
    pros,
    cons,
    canonicalUrl,
    breadcrumbs,
    faqs
  ]);

  return null;
};
