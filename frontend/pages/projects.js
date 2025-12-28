import Head from 'next/head'
import { useState } from 'react'

export default function Projects() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'AI Integration',
      description: 'Integrate AI agents for task automation',
      status: 'active',
      progress: 75,
      members: 5,
      dueDate: '2025-02-15',
      tasks: { completed: 12, total: 16 }
    },
    {
      id: 2,
      name: 'UI Redesign',
      description: 'Redesign the user interface for better UX',
      status: 'active',
      progress: 45,
      members: 3,
      dueDate: '2025-01-30',
      tasks: { completed: 8, total: 18 }
    },
    {
      id: 3,
      name: 'Database Migration',
      description: 'Migrate to new database system',
      status: 'completed',
      progress: 100,
      members: 4,
      dueDate: '2024-12-20',
      tasks: { completed: 15, total: 15 }
    },
    {
      id: 4,
      name: 'Security Audit',
      description: 'Perform comprehensive security audit',
      status: 'pending',
      progress: 0,
      members: 2,
      dueDate: '2025-03-10',
      tasks: { completed: 0, total: 10 }
    }
  ])

  const [showNewProjectModal, setShowNewProjectModal] = useState(false)
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    dueDate: ''
  })

  const handleCreateProject = () => {
    if (!newProject.name.trim()) return

    const project = {
      id: projects.length + 1,
      name: newProject.name,
      description: newProject.description,
      status: 'pending',
      progress: 0,
      members: 1,
      dueDate: newProject.dueDate,
      tasks: { completed: 0, total: 0 }
    }

    setProjects([...projects, project])
    setNewProject({ name: '', description: '', dueDate: '' })
    setShowNewProjectModal(false)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-cyan-400/20 text-cyan-400'
      case 'completed': return 'bg-green-400/20 text-green-400'
      case 'pending': return 'bg-yellow-400/20 text-yellow-400'
      default: return 'bg-navy-700 text-navy-400'
    }
  }

  return (
    <>
      <Head>
        <title>Projects - TaskFlow</title>
        <meta name="description" content="TaskFlow Projects" />
      </Head>

      {/* Header */}
      <div className="bg-navy-950 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-1">Projects</h1>
        <p className="text-navy-400 text-sm">Manage your projects and teams</p>
      </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-6xl mx-auto">
            {/* New Project Button */}
            <div className="mb-6 flex justify-end">
              <button
                onClick={() => setShowNewProjectModal(true)}
                className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors inline-flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>New Project</span>
              </button>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm hover:border-cyan-400/30 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white">{project.name}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-navy-400 mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-navy-400">Progress</span>
                      <span className="text-white">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-navy-700 rounded-full h-2">
                      <div 
                        className="bg-cyan-400 h-2 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-4">
                      <span className="text-navy-400">{project.tasks.completed}/{project.tasks.total} tasks</span>
                      <span className="text-navy-400">{project.members} members</span>
                    </div>
                    <span className="text-navy-400">{new Date(project.dueDate).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-navy-700 flex justify-end">
                    <button className="text-cyan-400 hover:text-cyan-300 font-medium text-sm">
                      View Project
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-navy-800 border border-navy-700 rounded-3xl w-full max-w-md p-6 shadow-2xl shadow-cyan-400/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Create New Project</h2>
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="w-10 h-10 rounded-full bg-navy-700 hover:bg-navy-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-navy-300 text-sm mb-2">Project Name</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <label className="block text-navy-300 text-sm mb-2">Description</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  rows="3"
                  className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Describe your project"
                />
              </div>
              <div>
                <label className="block text-navy-300 text-sm mb-2">Due Date (Optional)</label>
                <input
                  type="date"
                  value={newProject.dueDate}
                  onChange={(e) => setNewProject({...newProject, dueDate: e.target.value})}
                  className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="px-6 py-2.5 bg-navy-700 text-white rounded-lg font-semibold hover:bg-navy-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}