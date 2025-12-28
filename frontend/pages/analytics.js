import Head from 'next/head'
import { useState } from 'react'

export default function Analytics() {
  // Mock data for analytics
  const [timeRange, setTimeRange] = useState('7d')

  const taskData = [
    { day: 'Mon', completed: 8, pending: 3 },
    { day: 'Tue', completed: 5, pending: 7 },
    { day: 'Wed', completed: 12, pending: 2 },
    { day: 'Thu', completed: 7, pending: 5 },
    { day: 'Fri', completed: 9, pending: 4 },
    { day: 'Sat', completed: 4, pending: 6 },
    { day: 'Sun', completed: 6, pending: 3 }
  ]

  const projectData = [
    { name: 'AI Integration', progress: 75, tasks: { completed: 12, total: 16 } },
    { name: 'UI Redesign', progress: 45, tasks: { completed: 8, total: 18 } },
    { name: 'Database Migration', progress: 100, tasks: { completed: 15, total: 15 } },
    { name: 'Security Audit', progress: 0, tasks: { completed: 0, total: 10 } }
  ]

  const stats = {
    totalTasks: 42,
    completedTasks: 28,
    pendingTasks: 14,
    completedProjects: 1,
    totalProjects: 4,
    productivity: 67
  }

  return (
    <>
      <Head>
        <title>Analytics - TaskFlow</title>
        <meta name="description" content="TaskFlow Analytics Dashboard" />
      </Head>

      {/* Header */}
      <div className="bg-navy-950 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-1">Analytics</h1>
        <p className="text-navy-400 text-sm">Track your productivity and task performance</p>
      </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Time Range Selector */}
            <div className="flex justify-end mb-6">
              <div className="inline-flex rounded-lg border border-navy-700 bg-navy-900 p-1">
                {['7d', '30d', '90d'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 text-sm font-medium rounded-md ${
                      timeRange === range
                        ? 'bg-cyan-400 text-navy-900'
                        : 'text-navy-400 hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Total Tasks */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Total Tasks</p>
                <div className="flex items-center justify-between">
                  <p className="text-white text-4xl font-bold">{stats.totalTasks}</p>
                  <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Completed Tasks */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Completed</p>
                <div className="flex items-center justify-between">
                  <p className="text-white text-4xl font-bold">{stats.completedTasks}</p>
                  <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Pending Tasks */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Pending</p>
                <div className="flex items-center justify-between">
                  <p className="text-white text-4xl font-bold">{stats.pendingTasks}</p>
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Productivity */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Productivity</p>
                <div className="flex items-center justify-between">
                  <p className="text-white text-4xl font-bold">{stats.productivity}%</p>
                  <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts and Data */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Task Completion Chart */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <h3 className="text-white text-lg font-bold mb-4">Task Completion</h3>
                <div className="h-64 flex items-end space-x-2">
                  {taskData.map((day, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div className="flex items-end justify-center space-x-1 w-full h-40">
                        <div 
                          className="w-3/5 bg-green-500 rounded-t hover:bg-green-400 transition-colors"
                          style={{ height: `${(day.completed / 15) * 100}%` }}
                        ></div>
                        <div 
                          className="w-3/5 bg-navy-600 rounded-t hover:bg-navy-500 transition-colors"
                          style={{ height: `${(day.pending / 15) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-navy-400 text-xs mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center space-x-6 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                    <span className="text-navy-400 text-xs">Completed</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-navy-600 rounded mr-2"></div>
                    <span className="text-navy-400 text-xs">Pending</span>
                  </div>
                </div>
              </div>

              {/* Project Progress */}
              <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
                <h3 className="text-white text-lg font-bold mb-4">Project Progress</h3>
                <div className="space-y-5">
                  {projectData.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-white text-sm">{project.name}</span>
                        <span className="text-navy-400 text-sm">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-navy-700 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-cyan-400" 
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between mt-1">
                        <span className="text-navy-400 text-xs">{project.tasks.completed} completed</span>
                        <span className="text-navy-400 text-xs">{project.tasks.total} total</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-white text-lg font-bold mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {[
                  { action: 'Completed task', item: 'Review API documentation', time: '2 hours ago', type: 'completed' },
                  { action: 'Created project', item: 'Database Migration', time: '5 hours ago', type: 'created' },
                  { action: 'Updated task', item: 'Fix authentication bug', time: '1 day ago', type: 'updated' },
                  { action: 'Added comment', item: 'UI Redesign', time: '1 day ago', type: 'comment' },
                  { action: 'Completed task', item: 'Prepare presentation', time: '2 days ago', type: 'completed' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-start border-b border-navy-700 pb-4 last:border-0 last:pb-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'completed' ? 'bg-green-500/20' : 
                      activity.type === 'created' ? 'bg-cyan-500/20' : 
                      activity.type === 'updated' ? 'bg-yellow-500/20' : 
                      'bg-navy-700'
                    }`}>
                      {activity.type === 'completed' ? (
                        <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : activity.type === 'created' ? (
                        <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      ) : activity.type === 'updated' ? (
                        <svg className="w-4 h-4 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-white">
                        <span className="font-medium">{activity.action}</span> {activity.item}
                      </p>
                      <p className="text-navy-400 text-sm">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </>
  )
}