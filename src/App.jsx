import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Features />

        {/* Call to Action Section */}
        <section className="bg-blue-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-white mb-4">
              Klar til at tage det næste skridt?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Begynd din træning i dag og bliv en del af det danske fællesskab.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors">
              Opret gratis profil
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold text-white tracking-tight">DanskStatsborger</span>
              <p className="mt-2">© 2025 Alle rettigheder forbeholdes.</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white">Om os</a>
              <a href="#" className="hover:text-white">Privatlivspolitik</a>
              <a href="#" className="hover:text-white">Vilkår</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
