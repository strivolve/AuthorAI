import React from "react";

import { FEATURES } from "../../utils/data";

const Features = () => {
  return (
    <div
      id="features"
      className="relative py-24 lg:py-32 bg-slate-950 overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-950/50"></div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold text-slate-100">
              Features
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-5xl font-bold text-slate-100 tracking-tight">
            Everything You Need to{" "}
            <span className="block mt-2 bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Create Your Ebook
            </span>
          </h2>

          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Our platform is a packed with powerful features to help you write,
            design, and publish your effortlessly.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.slice(0, 3).map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-purple-50/0 group-hover:from-violet-50/50 group-hover:to-purple-50/30 rounded-2xl transition-all duration-300"></div>

                  <div className="relative space-y-4">
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg shadow-${feature.gradient}/20 group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-blue-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>

                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-blue-400 text-sm font-medium inline-flex items-center">
                        Learn more
                        <svg
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:justify-center sm:items-stretch gap-6">
            {FEATURES.slice(3).map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="group relative w-full max-w-md bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-blue-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-50/0 to-purple-50/0 group-hover:from-violet-50/50 group-hover:to-purple-50/30 rounded-2xl transition-all duration-300"></div>

                  <div className="relative space-y-4">
                    <div
                      className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg shadow-${feature.gradient}/20 group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-blue-300 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>

                    <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-blue-400 text-sm font-medium inline-flex items-center">
                        Learn more
                        <svg
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-slate-400 mb-6">Ready to get started?</p>
          <a
            href="/signup"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:contrast-105 transition-all duration-200"
          >
            <span>Start Creating Today</span>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="m13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Features;
