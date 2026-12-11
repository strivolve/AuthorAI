import React from "react";

import { TESTIMONIALS } from "../../utils/data";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  return (
    <div
      id="testimonials"
      className="relative pt-16 pb-20 lg:pt-20 lg:pb-28 -mt-16 lg:-mt-20 bg-slate-950 overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-64 bg-blue-500/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-7 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-700 shadow-sm">
            <Star className="w-4 h-4 text-blue-400 fill-blue-400" />
            <span className="text-sm font-semibold text-slate-100">
              Testimonials
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-100 tracking-tight">
            Loved by Creators
            <span className="block mt-2 mb-6 bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Everywhere
            </span>
          </h2>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our users have to say
            about their experience.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/80 backdrop-blur-sm rounded-3xl p-8 border border-slate-800 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30 rotate-6 group-hover:rotate-12 transition-transform duration-300">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating Star */}
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-blue-400 fill-blue-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-300 mb-8 leading-relaxed text-base">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-purple-600 rounded-full blur opacity-30"></div>
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="relative w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-lg"
                  />
                </div>

                <div className="flex-1">
                  <p className="font-semibold text-slate-100 text-base">
                    {testimonial.author}
                  </p>
                  <p className="text-slate-400 text-sm">{testimonial.title}</p>
                </div>
              </div>

              {/* Hover Gradient Backgroud */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/0 to-slate-950/0 group-hover:from-blue-500/10 group-hover:to-blue-600/20 rounded-3xl transition-all duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-slate-100 mb-2">50K+</div>
            <div className="text-slate-400">Happy Creators</div>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-slate-100 mb-2">4.9/5</div>
            <div className="text-slate-400">Average Rating</div>
          </div>

          <div className="text-center">
            <div className="text-4xl font-bold text-slate-100 mb-2">100K+</div>
            <div className="text-slate-400">Ebook Created</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
