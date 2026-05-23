import Image from "next/image";
import { FaGlobeAsia, FaCode, FaServer, FaSearch } from "react-icons/fa";

export default function About() {
  const topics = [
    { icon: FaServer, title: "App Router", description: "Modern routing system" },
    { icon: FaCode, title: "Dynamic Routing", description: "Route parameters" },
    { icon: FaServer, title: "Server Components", description: "SSR capabilities" },
    { icon: FaCode, title: "Client Components", description: "Interactive UI" },
    { icon: FaSearch, title: "Data Fetching", description: "API integration" },
    { icon: FaServer, title: "Loading UI", description: "Skeleton screens" },
    { icon: FaCode, title: "Error Handling", description: "Error boundaries" },
    { icon: FaSearch, title: "Search & Filter", description: "Advanced features" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section with Image */}
      <div className="relative w-full h-[400px] overflow-hidden">
        <Image
          src="/about.jpg"
          alt="World Map"
          fill
          className="object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="w-full px-6 py-12 sm:px-8 lg:px-16 max-w-7xl mx-auto">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-lg bg-sky-500/20 border border-sky-500/50">
                <FaGlobeAsia className="text-4xl text-sky-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-white">
                About World Explorer
              </h1>
            </div>
            <p className="text-xl text-slate-300 max-w-2xl">
              A modern web application to discover and explore countries around the globe
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-6 py-16 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto space-y-16">

          {/* Project Description Section */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-white">
                What This Project Does
              </h2>
              <p className="text-lg text-slate-300 leading-8 mb-6">
                World Explorer is a web application that allows users to explore countries around the world with an intuitive and modern interface.
              </p>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 border border-sky-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                  </div>
                  <p className="text-slate-300">Search and filter countries by name and region</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 border border-sky-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                  </div>
                  <p className="text-slate-300">View detailed information like population, capital, and currencies</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 border border-sky-500 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-sky-400" />
                  </div>
                  <p className="text-slate-300">Beautiful dark-themed responsive design</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
                <p className="text-4xl font-bold text-sky-400 mb-2">250+</p>
                <p className="text-slate-400">Countries Available</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
                <p className="text-4xl font-bold text-sky-400 mb-2">Real-time</p>
                <p className="text-slate-400">Data Updates</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
                <p className="text-4xl font-bold text-sky-400 mb-2">100%</p>
                <p className="text-slate-400">Responsive</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-sm">
                <p className="text-4xl font-bold text-sky-400 mb-2">Fast</p>
                <p className="text-slate-400">Performance</p>
              </div>
            </div>
          </section>

          {/* API Section */}
          <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/50 to-slate-950/50 p-8 sm:p-12 backdrop-blur-sm">
            <h2 className="text-3xl font-bold mb-6 text-white">API Integration</h2>
            <p className="text-lg text-slate-300 mb-8">
              This project leverages the REST Countries API to fetch comprehensive country data in real-time.
            </p>
            <a
              href="https://restcountries.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold transition-colors duration-300"
            >
              <span>Visit REST Countries API</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </section>

          {/* Next.js Topics */}
          <section>
            <h2 className="text-3xl font-bold mb-10 text-white">Next.js Features & Topics</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-900/60 p-6 transition-all duration-300 hover:border-sky-500/50 backdrop-blur-sm"
                  >
                    <div className="mb-4 inline-block p-3 rounded-lg bg-sky-500/10 group-hover:bg-sky-500/20 transition-colors">
                      <Icon className="text-2xl text-sky-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{topic.title}</h3>
                    <p className="text-sm text-slate-400">{topic.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Features Section */}
          <section>
            <h2 className="text-3xl font-bold mb-10 text-white">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 backdrop-blur-sm">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center">
                    <span className="text-2xl text-sky-400">🔍</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Smart Search</h3>
                    <p className="text-slate-400">Real-time country search and filtering capabilities</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 backdrop-blur-sm">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center">
                    <span className="text-2xl text-sky-400">🎨</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Modern Design</h3>
                    <p className="text-slate-400">Beautiful dark theme with smooth animations</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 backdrop-blur-sm">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center">
                    <span className="text-2xl text-sky-400">📱</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Fully Responsive</h3>
                    <p className="text-slate-400">Optimized for all devices and screen sizes</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 backdrop-blur-sm">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-sky-500/10 flex items-center justify-center">
                    <span className="text-2xl text-sky-400">⚡</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">High Performance</h3>
                    <p className="text-slate-400">Optimized for speed and seamless user experience</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}