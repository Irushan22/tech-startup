"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import {
  testimonials,
  testimonialsEyebrow,
  testimonialsHeadlinePrefix,
  testimonialsHeadlineHighlight,
} from "../config/siteData";

export default function TestimonialSection() {
  // Hidden until there are real client quotes to show.
  if (testimonials.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="relative bg-white py-24 lg:py-32 overflow-hidden"
      style={{
        fontFamily: "var(--font-raleway), sans-serif",
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        
        {/* Top: Centered Header */}
        <div className="text-center mb-16">
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-0.5 w-12" style={{ background: "var(--brand-blue)" }} />
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--brand-blue)" }}>
              {testimonialsEyebrow}
            </span>
            <span className="h-0.5 w-12" style={{ background: "var(--brand-blue)" }} />
          </div>

          <h2
            className="text-3xl font-extrabold leading-tight sm:text-4xl"
            style={{ color: "var(--brand-navy-dark)", fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {testimonialsHeadlinePrefix}<span style={{ color: "var(--brand-navy)" }}>{testimonialsHeadlineHighlight}</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            spaceBetween={32}
            slidesPerView={1}
            centeredSlides={true}
            breakpoints={{
              768: { slidesPerView: 1.6 },
              1024: { slidesPerView: 2.2 },
            }}
            navigation={{
              prevEl: ".testi-prev",
              nextEl: ".testi-next",
            }}
            pagination={{
              el: ".testi-pagination",
              clickable: true,
              bulletClass: "testi-bullet",
              bulletActiveClass: "testi-bullet-active",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: true,
            }}
            loop={true}
          >
            {testimonials.map((testimonial, i) => (
              <SwiperSlide key={i}>
                {({ isActive }) => (
                  <div
                    className={`relative p-8 lg:p-10 transition-all duration-500 ${
                      isActive 
                        ? "bg-brand-navy scale-100 shadow-2xl" 
                        : "bg-surface-soft scale-95 opacity-70"
                    }`}
                  >
                    {/* Quote Mark */}
                    <div className={`absolute top-6 right-8 ${isActive ? "opacity-10" : "opacity-[0.04]"}`}>
                      <svg className={`h-14 w-14 ${isActive ? "text-white" : "text-brand-navy"}`} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    {/* Star Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, s) => (
                        <svg key={s} className={`h-4 w-4 ${isActive ? "text-yellow-400" : "text-yellow-400/50"}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote Text */}
                    <p className={`text-base leading-relaxed font-medium mb-8 ${
                      isActive ? "text-white/90" : "text-text-secondary"
                    }`}>
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className={`relative flex h-12 w-12 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border-2 ${
                        testimonial.image
                          ? "border-white/20"
                          : isActive
                            ? "border-white/20 bg-white/15 text-white/70"
                            : "border-brand-navy/10 bg-brand-navy/10 text-brand-navy/50"
                      }`}>
                        {testimonial.image ? (
                          <Image
                            src={testimonial.image}
                            alt={testimonial.author}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          /* Placeholder avatar: generic person silhouette */
                          <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="12" cy="8.5" r="4" />
                            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <h4
                          className={`text-sm font-bold ${isActive ? "text-white" : "text-brand-navy-dark"}`}
                          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                        >
                          {testimonial.author}
                        </h4>
                        <p className={`text-[10px] font-bold uppercase tracking-wider mt-0.5 ${
                          isActive ? "text-white/50" : "text-brand-blue"
                        }`}>
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Bottom Controls: Arrows + Pagination dots centered */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button className="testi-prev flex h-11 w-11 items-center justify-center border border-brand-navy/20 text-brand-navy hover:bg-brand-navy hover:text-white transition-all duration-300 cursor-pointer">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>

            {/* Pagination Dots */}
            <div className="testi-pagination flex items-center gap-2" />

            <button className="testi-next flex h-11 w-11 items-center justify-center border border-brand-navy/20 text-brand-navy hover:bg-brand-navy hover:text-white transition-all duration-300 cursor-pointer">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>


      </div>

      {/* Custom Pagination Styles */}
      <style jsx global>{`
        .testi-bullet {
          display: inline-block;
          width: 8px;
          height: 8px;
          background: var(--brand-navy);
          opacity: 0.2;
          cursor: pointer;
          transition: all 0.3s;
        }
        .testi-bullet-active {
          opacity: 1;
          width: 28px;
          border-radius: 0;
        }
      `}</style>
    </section>
  );
}
