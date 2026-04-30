import React from 'react'
import Link from 'next/link'
import { MessageSquare, Mail, Phone, MessageCircle, Zap, Shield, Clock, Users } from 'lucide-react'

export default function Home() {
  const channels = [
    { icon: MessageSquare, label: 'Web Chat', color: 'from-blue-500 to-blue-600', desc: 'Instant messaging' },
    { icon: Mail, label: 'Email', color: 'from-purple-500 to-purple-600', desc: 'Detailed support' },
    { icon: MessageCircle, label: 'WhatsApp', color: 'from-green-500 to-green-600', desc: 'Quick replies' },
    { icon: Phone, label: 'Voice', color: 'from-orange-500 to-orange-600', desc: 'Direct call' }
  ]

  const features = [
    { icon: Zap, title: 'Lightning Fast', desc: 'Get responses in seconds' },
    { icon: Shield, title: 'Secure', desc: 'Your data is protected' },
    { icon: Clock, title: '24/7 Support', desc: 'Always available' },
    { icon: Users, title: 'Expert Team', desc: 'Trained professionals' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-blob" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-orange-500 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-blob" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-purple-500/20 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            SupportHub
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#features" className="text-gray-300 hover:text-white transition">Features</a>
            <a href="#channels" className="text-gray-300 hover:text-white transition">Channels</a>
            <a href="#contact" className="text-gray-300 hover:text-white transition">Contact</a>
            <Link href="/admin" className="text-gray-300 hover:text-white transition">Admin</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6 leading-tight">
            Support When You Need It
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 leading-relaxed">
            Connect with our expert support team across multiple channels. Choose your preferred way to communicate and get instant help.
          </p>
          <Link href="/support-form">
            <button className="group relative px-8 md:px-12 py-4 font-bold text-lg overflow-hidden rounded-xl inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition duration-300 group-hover:scale-110"></div>
              <span className="relative text-white flex items-center justify-center gap-2">
                Get Started Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </Link>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            const colors = [
              'from-blue-500 to-cyan-500',
              'from-purple-500 to-pink-500',
              'from-orange-500 to-red-500',
              'from-green-500 to-emerald-500'
            ]
            return (
              <div key={idx} className="group relative animate-fade-in" style={{ animationDelay: `${idx * 150}ms` }}>
                <div className={`absolute inset-0 bg-gradient-to-r ${colors[idx]} rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500`}></div>
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-6 hover:border-purple-400/80 transition duration-300 group-hover:shadow-2xl shadow-lg">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colors[idx]} p-2.5 mb-4 shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-300 text-sm font-medium">{feature.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Channels Section */}
        <div id="channels" className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            Choose Your Channel
          </h2>
          <p className="text-center text-gray-300 mb-12 text-lg">
            Pick the communication method that works best for you
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map((channel, idx) => {
              const Icon = channel.icon
              return (
                <div
                  key={idx}
                  className="group relative animate-fade-in"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${channel.color} rounded-2xl blur-xl opacity-40 group-hover:opacity-100 transition duration-500 group-hover:blur-2xl`}></div>
                  <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-8 text-center hover:border-purple-400/80 transition duration-300 transform group-hover:scale-110 cursor-pointer shadow-2xl">
                    <div className="mb-4 flex justify-center">
                      <div className={`p-4 rounded-xl bg-gradient-to-r ${channel.color} shadow-lg`}>
                        <Icon className="w-8 h-8 text-white drop-shadow-lg" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-2">{channel.label}</h3>
                    <p className="text-gray-300 text-sm mb-4 font-medium">{channel.desc}</p>
                    <button className={`w-full py-3 px-4 bg-gradient-to-r ${channel.color} text-white rounded-lg font-bold hover:shadow-lg transition transform hover:scale-105 shadow-lg`}>
                      Select
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="group relative text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
                50K+
              </div>
              <p className="text-gray-300 font-semibold">Happy Customers</p>
            </div>
          </div>
          <div className="group relative text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                2 min
              </div>
              <p className="text-gray-300 font-semibold">Avg Response Time</p>
            </div>
          </div>
          <div className="group relative text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-8 shadow-lg">
              <div className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-red-400 mb-2">
                99%
              </div>
              <p className="text-gray-300 font-semibold">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div id="contact" className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-40"></div>
          <div className="relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border-2 border-purple-500/50 rounded-3xl p-8 md:p-16 text-center shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
              Ready to Get Support?
            </h2>
            <p className="text-gray-300 mb-8 text-lg font-medium">
              Start your support request now and connect with our team instantly
            </p>
            <Link href="/support-form">
              <button className="group relative px-10 py-4 font-bold text-lg overflow-hidden rounded-xl inline-block shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition duration-300 group-hover:scale-110"></div>
                <span className="relative text-white flex items-center justify-center gap-2">
                  Start Support Request
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-purple-500/20 backdrop-blur-md mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-gray-400">
          <p>&copy; 2026 SupportHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
