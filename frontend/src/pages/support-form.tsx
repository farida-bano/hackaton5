import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { messageService } from '@/services/api'

export default function SupportForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    channel: 'web',
    subject: '',
    message: '',
    priority: 'medium'
  })

  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [ticketId, setTicketId] = useState('')

  const channels = [
    { value: 'web', label: 'Web Chat', icon: '💬' },
    { value: 'email', label: 'Email', icon: '📧' },
    { value: 'whatsapp', label: 'WhatsApp', icon: '📱' },
    { value: 'voice', label: 'Voice Call', icon: '☎️' }
  ]

  const priorities = [
    { value: 'low', label: 'Low', color: 'from-blue-500 to-blue-600' },
    { value: 'medium', label: 'Medium', color: 'from-yellow-500 to-yellow-600' },
    { value: 'high', label: 'High', color: 'from-orange-500 to-orange-600' },
    { value: 'urgent', label: 'Urgent', color: 'from-red-500 to-red-600' }
  ]

  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      console.log('Submitting form with data:', formData)
      const response = await messageService.create({
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        channel: formData.channel,
        subject: formData.subject,
        content: formData.message,
        priority: formData.priority
      })
      console.log('Full Response:', response)
      console.log('Response Data:', response.data)
      console.log('Ticket ID:', response.data?.ticket_id)

      // Success - set submitted to true
      setTicketId(response.data?.ticket_id || '')
      setSubmitted(true)
      console.log('✅ Success! Form submitted with ticket:', response.data?.ticket_id)

      // Show success for 10 seconds then reset
      setTimeout(() => {
        console.log('Resetting form...')
        setSubmitted(false)
        setFormData({
          name: '',
          email: '',
          phone: '',
          channel: 'web',
          subject: '',
          message: '',
          priority: 'medium'
        })
      }, 10000)
    } catch (err: any) {
      console.error('❌ Full Error:', err)
      console.error('Error Message:', err.message)
      console.error('Error Response:', err.response)
      const errorMsg = err.response?.data?.detail || err.message || 'Failed to submit form. Please try again.'
      setError(errorMsg)
      console.error('Error set to:', errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 border-b border-purple-500/20 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
              Support Request
            </h1>
            <p className="text-gray-300 text-lg">
              Tell us how we can help you. Our team will respond shortly.
            </p>
          </div>

          {/* Success Message */}
          {submitted && (
            <div className="mb-8 p-6 bg-green-500/10 border border-green-500/50 rounded-xl flex items-start gap-4">
              <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-green-400 font-semibold mb-1 text-lg">✅ Request Submitted Successfully!</h3>
                <p className="text-green-300 text-sm">Thank you for contacting us. We'll get back to you soon.</p>
                {ticketId && <p className="text-green-300 text-sm mt-2 font-bold">Your Ticket ID: <span className="font-mono text-base">{ticketId}</span></p>}
                <p className="text-green-300 text-xs mt-3">Redirecting in 10 seconds...</p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-6 bg-red-500/10 border border-red-500/50 rounded-xl flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-red-400 font-semibold mb-1">Error</h3>
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Form - Hide if submitted */}
          {!submitted && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-200 mb-3">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-2 border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition shadow-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-200 mb-3">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-2 border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition shadow-lg"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-bold text-gray-200 mb-3">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-2 border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition shadow-lg"
              />
            </div>

            {/* Channel Selection */}
            <div>
              <label className="block text-sm font-bold text-gray-200 mb-3">
                Preferred Channel *
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {channels.map(ch => (
                  <button
                    key={ch.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, channel: ch.value }))}
                    className={`p-4 rounded-lg border-2 transition text-center font-semibold transform hover:scale-105 ${
                      formData.channel === ch.value
                        ? 'border-purple-500 bg-gradient-to-r from-purple-600/50 to-pink-600/50 shadow-lg shadow-purple-500/50'
                        : 'border-purple-500/30 bg-slate-800/50 hover:border-purple-500/80 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="text-2xl mb-2">{ch.icon}</div>
                    <div className="text-xs text-gray-200">{ch.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-bold text-gray-200 mb-3">
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What is this about?"
                className="w-full px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-2 border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition shadow-lg"
              />
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-bold text-gray-200 mb-3">
                Priority Level
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {priorities.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, priority: p.value }))}
                    className={`p-3 rounded-lg border-2 transition font-bold transform hover:scale-105 ${
                      formData.priority === p.value
                        ? `border-${p.value === 'low' ? 'blue' : p.value === 'medium' ? 'yellow' : p.value === 'high' ? 'orange' : 'red'}-500 bg-gradient-to-r ${p.color} bg-opacity-40 shadow-lg`
                        : 'border-purple-500/30 bg-slate-800/50 hover:border-purple-500/80'
                    } text-white text-sm`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-bold text-gray-200 mb-3">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Please describe your issue in detail..."
                rows={6}
                className="w-full px-4 py-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 border-2 border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition resize-none shadow-lg"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 group relative px-8 py-4 font-bold text-lg overflow-hidden rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition duration-300 group-hover:scale-110"></div>
                <span className="relative text-white flex items-center justify-center gap-2">
                  {loading ? 'Submitting...' : 'Submit Request'}
                  {!loading && <Send className="w-5 h-5" />}
                </span>
              </button>
              <Link href="/">
                <button
                  type="button"
                  className="px-8 py-4 font-bold text-lg rounded-xl border-2 border-purple-500/80 text-purple-300 hover:border-purple-400 hover:bg-purple-500/20 transition shadow-lg"
                >
                  Cancel
                </button>
              </Link>
            </div>
          </form>
          )}

          {/* Info Box */}
          <div className="mt-12 p-6 bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-purple-500/30 rounded-xl shadow-lg">
            <h3 className="text-white font-bold mb-3 text-lg">💡 Quick Tips</h3>
            <ul className="space-y-2 text-gray-300 text-sm font-medium">
              <li>• Be specific about your issue for faster resolution</li>
              <li>• Include any error messages or screenshots if applicable</li>
              <li>• Our average response time is 2 minutes</li>
              <li>• Check your email for updates on your request</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
