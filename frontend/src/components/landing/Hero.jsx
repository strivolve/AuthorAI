import { Link } from "react-router-dom";

import { ArrowRight, Sparkles, BookOpen, Zap } from "lucide-react";

import { useAuth } from "../../context/AuthContext";

// import HERO_IMG from "../../assets/hero-img.png";
import HERO_IMG from "../../assets/books.jpg";

const Hero = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="relative bg-slate-950 overflow-hidden">
      {/* Formatting Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-500/15 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="max-w-xl space-y-8">
            <div className="inline-flex items-center space-y-2 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-700 shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-slate-100">
                AI-Powered Publishing
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-6xl font-bold text-slate-100 leading-tight tracking-tight">
              Create Stunning
              <span className="block mt-2 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-500 bg-clip-text text-transparent">
                Ebooks in Minutes
              </span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed">
              From idea to published ebook and audiobook, our AI-powered platform helps you
              write, design, export, and narrate professional-quality stories effortlessly.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                to={isAuthenticated ? "/dashboard" : "/login"}
                className="group inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 transition-all duration-200"
              >
                <span>Start Creating for free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center space-x-2 text-slate-300 font-medium hover:text-blue-400 transition-colors duration-200"
              >
                {/* <span>Watch Demo</span>
                <span className="text-blue-400">→</span> */}
              </a>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-2xl font-bold text-slate-100">50K+</div>
                <div className="text-sm text-slate-400">Books Created</div>
              </div>

              <div className="w-px h-12 bg-slate-700"></div>

              <div>
                <div className="text-2xl font-bold text-slate-100">4.9/5</div>
                <div className="text-sm text-slate-400">User Rating</div>
              </div>

              <div className="w-px h-12 bg-slate-700"></div>

              <div>
                <div className="text-2xl font-bold text-slate-100">10min</div>
                <div className="text-sm text-slate-400">Avg. Creation</div>
              </div>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative bg-slate-900 rounded-xl shadow-xl overflow-hidden border border-slate-800">
                <img
                  src={HERO_IMG}
                  alt="AuthorAI Dashboard"
                  className="w-full h-auto"
                />

                <div className="absolute top-6 right-6 bg-slate-950 rounded-2xl shadow-xl p-4 backdrop-blur-sm border border-slate-800 animate-in fade-in slide-in-from-right duration-700">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>

                    <div>
                      <div className="text-xs text-slate-400">Processing</div>

                      <div className="text-sm font-semibold text-slate-100">
                        AI Generation
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 bg-slate-950 rounded-2xl shadow-xl p-4 backdrop-blur-sm border border-slate-800 animate-in fade-in slid-in-from-left duration-700 delay-300">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>

                    <div>
                      <div className="text-xs text-slate-400">Completed</div>
                      <div className="text-sm font-semibold text-slate-100">
                        247 Pages
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -top-8 -left-8 w-20 h-20 bg-violet-400/20 rounded-2xl rotate-12"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-400/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
