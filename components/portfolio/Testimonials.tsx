"use client";

import { Container } from "@/components/Container";
import { portfolioContent } from "@/data/profile";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-wrap border-border/70 border-t"
    >
      <Container>
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-5 lg:col-span-6">
            <p className="section-kicker">
              {portfolioContent.testimonials.kicker}
            </p>
            <h2 className="font-heading mt-5 max-w-xl text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
              {portfolioContent.testimonials.title}
            </h2>
            <p className="text-muted-foreground mt-5 max-w-md text-sm leading-7">
              {portfolioContent.testimonials.description}
            </p>
          </div>

          <div className="testimonial-stack col-span-4 md:col-span-6 md:col-start-3 lg:col-span-5 lg:col-start-8">
            {portfolioContent.testimonials.items.map((item, index) => (
              <article
                key={`${item.name}-${index}`}
                className="testimonial-card surface-glass sticky rounded-3xl p-6 sm:p-8"
                style={{
                  top: `calc(22vh + ${index * 24}px)`,
                  zIndex: index + 1,
                }}
              >
                <span
                  aria-hidden="true"
                  className="text-gradient font-heading text-5xl"
                >
                  “
                </span>
                <blockquote className="font-heading mt-3 text-xl leading-relaxed tracking-tight sm:text-2xl">
                  {item.quote}
                </blockquote>
                <div className="border-border mt-8 border-t pt-5">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    {item.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
