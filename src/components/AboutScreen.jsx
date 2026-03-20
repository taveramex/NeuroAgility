import React from 'react'
import { Home, Github, Linkedin, Mail } from 'lucide-react'

export default function AboutScreen({ onBackHome }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            Acerca de NeuroAgility
          </h1>
          <p className="text-slate-300">Conoce el proyecto y al desarrollador detrás</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Imagen */}
          <div className="flex items-center justify-center">
            <div className="bg-slate-800/40 backdrop-blur border-2 border-cyan-400/50 rounded-xl overflow-hidden shadow-2xl shadow-cyan-400/20">
              <img 
                src="/developer.jpg" 
                alt="Developer" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Descripción */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">👨‍💻 Quien Soy</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Soy un <span className="text-cyan-300 font-semibold">Full-Stack Developer Senior</span> apasionado por crear soluciones innovadoras que combinan diseño moderno con funcionalidad robusta.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Con experiencia en <span className="text-blue-300 font-semibold">React, Node.js, bases de datos y cloud computing</span>, me encanta trabajar en proyectos que desafían y mejoran la experiencia del usuario.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-blue-400 mb-4">🎯 Sobre NeuroAgility</h2>
              <p className="text-slate-300 leading-relaxed">
                NeuroAgility nace como un proyecto para entrenar y mejorar la velocidad mental a través de cálculos matemáticos. Una aplicación web moderna y responsiva que demuestra cómo combinar:
              </p>
              <ul className="mt-3 space-y-2 text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Interfaz moderna con React 18
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Base de datos en tiempo real con Supabase
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Diseño responsivo y atractivo
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Sistema de ranking global
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stack Tecnológico */}
        <div className="bg-slate-800/40 backdrop-blur border-2 border-slate-700 rounded-xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6">🛠️ Stack Tecnológico</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: 'React', color: 'from-cyan-400 to-blue-400' },
              { name: 'Vite', color: 'from-purple-400 to-pink-400' },
              { name: 'Tailwind CSS', color: 'from-blue-400 to-cyan-400' },
              { name: 'Supabase', color: 'from-green-400 to-cyan-400' },
              { name: 'JavaScript ES6+', color: 'from-yellow-400 to-orange-400' },
              { name: 'PostgreSQL', color: 'from-blue-500 to-purple-500' },
            ].map((tech) => (
              <div
                key={tech.name}
                className={`bg-gradient-to-r ${tech.color} p-0.5 rounded-lg`}
              >
                <div className="bg-slate-800 px-4 py-3 rounded text-center">
                  <p className="text-white font-semibold text-sm">{tech.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Valores */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-slate-800/40 backdrop-blur border border-cyan-400/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="text-cyan-400 font-bold mb-2">Innovación</h3>
            <p className="text-slate-400 text-sm">
              Siempre buscando nuevas formas de resolver problemas
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur border border-blue-400/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="text-blue-400 font-bold mb-2">Rendimiento</h3>
            <p className="text-slate-400 text-sm">
              Código optimizado y experiencias rápidas
            </p>
          </div>

          <div className="bg-slate-800/40 backdrop-blur border border-purple-400/30 rounded-lg p-6 text-center">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="text-purple-400 font-bold mb-2">Diseño</h3>
            <p className="text-slate-400 text-sm">
              Interfaces hermosas y funcionales
            </p>
          </div>
        </div>

        {/* Contacto */}
        <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/50 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-6 text-center">📞 Conecta Conmigo</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:taveramex@email.com"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-400/50 transition"
            >
              <Mail className="w-5 h-5" />
              Email
            </a>
            <a
              href="https://github.com/taveramex"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-700 to-slate-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-slate-500/50 transition"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/armando-tavera-esquivel/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-400/50 transition"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Footer Action */}
        <div className="text-center">
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-400/50 text-white rounded-lg font-bold transition"
          >
            <Home className="w-5 h-5" />
            Volver al Inicio
          </button>
        </div>

        {/* Copyright */}
        <div className="text-center text-slate-500 text-sm mt-8">
          <p>© 2026 NeuroAgility. Entrenando mentes a través de la velocidad.</p>
        </div>
      </div>
    </div>
  )
}
