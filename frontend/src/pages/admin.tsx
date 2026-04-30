import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, BarChart3, Users, MessageSquare, CheckCircle, Clock, AlertCircle, TrendingUp } from 'lucide-react'
import { ticketService, analyticsService } from '@/services/api'

interface Ticket {
  id?: string
  ticket_id?: string
  customer_name?: string
  customer_email?: string
  channel?: string
  priority?: string
  status?: string
  subject?: string
  description?: string
}

export default function AdminDashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [stats, setStats] = useState({
    totalTickets: 0,
    openTickets: 0,
    resolvedTickets: 0,
    avgResponseTime: '2 min'
  })
  const [loading, setLoading] = useState(true)
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      // Fetch tickets
      const ticketsRes = await ticketService.list(0, 50)
      setTickets(ticketsRes.data?.tickets || [])

      // Calculate stats
      const allTickets = ticketsRes.data?.tickets || []
      setStats({
        totalTickets: allTickets.length,
        openTickets: allTickets.filter((t: any) => t.status === 'open').length,
        resolvedTickets: allTickets.filter((t: any) => t.status === 'resolved').length,
        avgResponseTime: '2 min'
      })
    } catch (err) {
      console.error('Failed to load dashboard data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleResolveTicket = async () => {
    if (!selectedTicket) return
    try {
      const ticketId = selectedTicket.id || selectedTicket.ticket_id
      if (!ticketId) return
      await ticketService.resolve(ticketId)
      console.log('Ticket resolved:', ticketId)
      setSelectedTicket(null)
      // Reload dashboard data
      await loadDashboardData()
    } catch (err) {
      console.error('Failed to resolve ticket:', err)
    }
  }

  const handleAssignTicket = async () => {
    if (!selectedTicket) return
    try {
      const ticketId = selectedTicket.id || selectedTicket.ticket_id
      if (!ticketId) return
      await ticketService.assign(ticketId, 'agent-1')
      console.log('Ticket assigned:', ticketId)
      setSelectedTicket(null)
      // Reload dashboard data
      await loadDashboardData()
    } catch (err) {
      console.error('Failed to assign ticket:', err)
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'open': return 'bg-red-500/20 text-red-400 border-red-500/50'
      case 'in_progress': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
      case 'resolved': return 'bg-green-500/20 text-green-400 border-green-500/50'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'urgent': return 'from-red-500 to-red-600'
      case 'high': return 'from-orange-500 to-orange-600'
      case 'medium': return 'from-yellow-500 to-yellow-600'
      case 'low': return 'from-blue-500 to-blue-600'
      default: return 'from-gray-500 to-gray-600'
    }
  }

  const filteredTickets = filter === 'all'
    ? tickets
    : tickets.filter((t: any) => t.status === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 border-b border-purple-500/20 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Admin Dashboard
          </h1>
          <div className="w-20"></div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative container mx-auto px-4 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-2">Total Tickets</p>
                  <p className="text-4xl font-bold text-white">{stats.totalTickets}</p>
                </div>
                <BarChart3 className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-2">Open Tickets</p>
                  <p className="text-4xl font-bold text-white">{stats.openTickets}</p>
                </div>
                <AlertCircle className="w-12 h-12 text-red-400 opacity-50" />
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-2">Resolved</p>
                  <p className="text-4xl font-bold text-white">{stats.resolvedTickets}</p>
                </div>
                <CheckCircle className="w-12 h-12 text-green-400 opacity-50" />
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-2">Avg Response</p>
                  <p className="text-4xl font-bold text-white">{stats.avgResponseTime}</p>
                </div>
                <Clock className="w-12 h-12 text-purple-400 opacity-50" />
              </div>
            </div>
          </div>
        </div>

        {/* Tickets Section */}
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
          <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-2 border-slate-700/50 rounded-2xl p-8 shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Support Tickets</h2>
              <div className="flex gap-2">
                {['all', 'open', 'in_progress', 'resolved'].map(status => (
                  <button
                    key={status}
                    onClick={() => setFilter(status)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      filter === status
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                        : 'bg-slate-700/50 text-gray-300 hover:bg-slate-700'
                    }`}
                  >
                    {status === 'all' ? 'All' : status.replace('_', ' ').toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-400">Loading tickets...</p>
              </div>
            ) : filteredTickets.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">No tickets found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700/50">
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Ticket ID</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Customer</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Channel</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Priority</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Status</th>
                      <th className="text-left py-4 px-4 text-gray-300 font-semibold">Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTickets.map((ticket: any, idx: number) => (
                      <tr
                        key={idx}
                        className="border-b border-slate-700/30 hover:bg-slate-700/20 transition cursor-pointer"
                        onClick={() => setSelectedTicket(ticket)}
                      >
                        <td className="py-4 px-4 text-white font-mono text-sm">{ticket.ticket_id || `TKT-${idx + 1}`}</td>
                        <td className="py-4 px-4 text-gray-300">{ticket.customer_name || 'N/A'}</td>
                        <td className="py-4 px-4 text-gray-300 capitalize">{ticket.channel || 'web'}</td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${getPriorityColor(ticket.priority || 'medium')}`}>
                            {(ticket.priority || 'medium').toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(ticket.status || 'open')}`}>
                            {(ticket.status || 'open').replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-400 text-sm">{new Date().toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Selected Ticket Details */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-purple-500/50 rounded-2xl p-8 max-w-2xl w-full max-h-96 overflow-y-auto shadow-2xl">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-white">Ticket Details</h3>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 text-gray-300">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Ticket ID</p>
                    <p className="text-white font-mono">{selectedTicket.ticket_id || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <p className="text-white capitalize">{selectedTicket.status || 'open'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Customer</p>
                    <p className="text-white">{selectedTicket.customer_name || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">{selectedTicket.customer_email || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Channel</p>
                    <p className="text-white capitalize">{selectedTicket.channel || 'web'}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Priority</p>
                    <p className="text-white capitalize">{selectedTicket.priority || 'medium'}</p>
                  </div>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-2">Subject</p>
                  <p className="text-white">{selectedTicket.subject || 'N/A'}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-sm mb-2">Description</p>
                  <p className="text-white">{selectedTicket.description || 'N/A'}</p>
                </div>

                <div className="flex gap-4 pt-6">
                  <button
                    onClick={handleAssignTicket}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-bold hover:shadow-lg transition">
                    Assign to Agent
                  </button>
                  <button
                    onClick={handleResolveTicket}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-bold hover:shadow-lg transition">
                    Mark Resolved
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
