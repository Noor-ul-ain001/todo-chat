import Head from 'next/head'
import { useState, useEffect, useRef, FC, FormEvent, ChangeEvent } from 'react'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useAuth } from '@/contexts/AuthContext'

interface Task {
  id: string
  title: string
  description?: string
  status: 'pending' | 'in_progress' | 'completed'
  priority?: 'low' | 'medium' | 'high'
  due_date?: string
  created_at: string
  updated_at: string
}

interface Message {
  id: number
  text: string
  sender: 'user' | 'bot'
  timestamp: string
  image?: string
  modality?: 'text' | 'image'
  metadata?: any
  tasksAffected?: string[]
  isError?: boolean
}

interface SystemLog {
  id: string
  status: string
  text: string
  color: 'cyan' | 'green' | 'gray'
}

const Dashboard: FC = () => {
  const { user } = useAuth()

  // User state
  const userId = user?.id || 'user_123'
  const userName = user?.email?.split('@')[0] || 'User'

  // Tasks state
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoadingTasks, setIsLoadingTasks] = useState<boolean>(true)

  // Chat state
  const [showChatModal, setShowChatModal] = useState<boolean>(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [conversationId, setConversationId] = useState<string | null>(null)

  // Image upload state
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Filter state
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  // Auto-scroll chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Fetch tasks on mount
  useEffect(() => {
    if (userId) {
      fetchTasks()
    }
  }, [userId])

  const fetchTasks = async () => {
    setIsLoadingTasks(true)
    try {
      const response = await fetch(`${API_BASE_URL}/api/${userId}/tasks`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const tasksData = await response.json()
      setTasks(tasksData)
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
      setTasks([])
    } finally {
      setIsLoadingTasks(false)
    }
  }

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        alert('Image must be less than 10MB')
        return
      }
      setSelectedImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setSelectedImage(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if ((!inputValue.trim() && !selectedImage) || isLoading) return

    const currentInput = inputValue
    const currentImagePreview = imagePreview
    const modality = selectedImage ? 'image' : 'text'

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue || (selectedImage ? 'Uploaded an image' : ''),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString(),
      image: currentImagePreview || undefined,
      modality: modality
    }
    setMessages(prev => [...prev, userMessage])

    setInputValue('')
    setSelectedImage(null)
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    setIsLoading(true)

    try {
      const response = await callBackendAPI(currentInput, currentImagePreview, modality)

      const botMessage: Message = {
        id: Date.now() + 1,
        text: response.response,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString(),
        metadata: response.metadata,
        tasksAffected: response.tasks_affected || []
      }
      setMessages(prev => [...prev, botMessage])

      if (response.conversation_id && !conversationId) {
        setConversationId(response.conversation_id)
      }

      if (response.tasks_affected && response.tasks_affected.length > 0) {
        await fetchTasks()
      }
    } catch (error) {
      console.error('API Error:', error)
      const errorMessage: Message = {
        id: Date.now() + 1,
        text: error instanceof Error ? error.message : 'Sorry, I encountered an error. Please make sure the backend server is running.',
        sender: 'bot',
        isError: true,
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const callBackendAPI = async (message: string, imageData: string | null, modality: string) => {
    const metadata: any = {}
    if (imageData) {
      metadata.image_data = imageData
    }

    const response = await fetch(`${API_BASE_URL}/api/${userId}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: message || 'Process this image',
        modality: modality,
        conversation_id: conversationId,
        metadata: metadata
      })
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`)
    }

    return await response.json()
  }

  // Calculate statistics
  const totalTasks = tasks.length
  const pendingTasks = tasks.filter(t => t.status === 'pending').length
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress').length
  const completedTasks = tasks.filter(t => t.status === 'completed').length
  const activeTasks = pendingTasks + inProgressTasks

  // Filter tasks
  const filteredTasks = filterStatus === 'all' ? tasks : tasks.filter(t => t.status === filterStatus)

  // Generate system logs from tasks
  const systemLogs: SystemLog[] = tasks.slice(-6).reverse().map(task => ({
    id: task.id,
    status: task.status.toUpperCase().replace('_', '_'),
    text: task.title,
    color: task.status === 'completed' ? 'green' : task.status === 'in_progress' ? 'cyan' : 'gray'
  }))

  const quickCommands = [
    "Add new task: Review code",
    "Show pending tasks",
    "Complete task #1",
    "List all my tasks"
  ]

  return (
    <ProtectedRoute>
      <Head>
        <title>Dashboard - TaskFlow</title>
        <meta name="description" content="TaskFlow Dashboard" />
      </Head>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-navy-950 px-8 py-6 border-b border-navy-800">
            <h1 className="text-3xl font-bold text-white mb-1">
              Welcome back, <span className="text-cyan-400">{userName}</span>
            </h1>
            <p className="text-navy-400 text-sm">
              System operational. {activeTasks} active task{activeTasks !== 1 ? 's' : ''}. {pendingTasks} pending directive{pendingTasks !== 1 ? 's' : ''}.
            </p>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {/* New Project Button + AI Chat Button */}
          <div className="mb-6 flex items-center space-x-3">
            <button
              onClick={() => {
                setInputValue('Create a new project')
                setShowChatModal(true)
              }}
              className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl font-semibold hover:from-cyan-600 hover:to-cyan-700 transition-all inline-flex items-center space-x-2 shadow-lg shadow-cyan-500/20"
            >
              <span>New Project</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button
              onClick={() => setShowChatModal(true)}
              className="px-6 py-2.5 bg-navy-800/50 border-2 border-cyan-400 text-cyan-400 rounded-xl font-semibold hover:bg-navy-700 transition-all inline-flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
              <span>AI Assistant</span>
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {/* Total Tasks */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Total Tasks</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-5xl font-bold">{totalTasks}</p>
                <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Active Tasks */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Active</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-5xl font-bold">{activeTasks}</p>
                <div className="w-12 h-12 bg-cyan-400/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Pending */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Pending</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-5xl font-bold">{pendingTasks}</p>
                <div className="w-12 h-12 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Completed */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <p className="text-navy-400 text-sm mb-2 uppercase tracking-wider">Completed</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-5xl font-bold">{completedTasks}</p>
                <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Tasks List and System Logs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Tasks List - Takes 2 columns */}
            <div className="lg:col-span-2 bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-white text-xl font-bold">Tasks</h3>
                  <p className="text-navy-400 text-sm">Manage your tasks</p>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-navy-900 border border-navy-600 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="all">All Tasks</option>
                    <option value="pending">Pending</option>
                    <option value="in_progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    onClick={() => setShowChatModal(true)}
                    className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm flex items-center space-x-1"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>ADD TASK</span>
                  </button>
                </div>
              </div>

              {/* Task Items */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {isLoadingTasks ? (
                  <div className="text-center py-8">
                    <div className="inline-block w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-navy-400 mt-2">Loading tasks...</p>
                  </div>
                ) : filteredTasks.length === 0 ? (
                  <div className="text-center py-8">
                    <svg className="w-16 h-16 text-navy-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <p className="text-navy-400">No tasks found</p>
                    <button
                      onClick={() => {
                        setInputValue('Add a new task')
                        setShowChatModal(true)
                      }}
                      className="mt-3 text-cyan-400 hover:text-cyan-300 text-sm"
                    >
                      Create your first task
                    </button>
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-navy-900/50 border border-navy-700 rounded-xl p-4 hover:border-cyan-400/30 transition-colors group"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-white font-semibold">{task.title}</h4>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              task.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                              task.status === 'in_progress' ? 'bg-cyan-400/20 text-cyan-400' :
                              'bg-navy-700 text-navy-400'
                            }`}>
                              {task.status.replace('_', ' ')}
                            </span>
                            {task.priority && (
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                                task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-blue-500/20 text-blue-400'
                              }`}>
                                {task.priority}
                              </span>
                            )}
                          </div>
                          {task.description && (
                            <p className="text-navy-400 text-sm mb-2">{task.description}</p>
                          )}
                          <div className="flex items-center space-x-4 text-xs text-navy-500">
                            {task.due_date && (
                              <span>Due: {new Date(task.due_date).toLocaleDateString()}</span>
                            )}
                            <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setInputValue(`Update task #${task.id}`)
                            setShowChatModal(true)
                          }}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-navy-400 hover:text-cyan-400"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* System Logs - Takes 1 column */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="text-white text-lg font-bold mb-1">System Logs</h3>
              <p className="text-navy-400 text-xs mb-4 uppercase tracking-wider">Live Event Stream</p>

              <div className="space-y-2">
                {systemLogs.map((log) => (
                  <div key={log.id} className="flex items-center space-x-2 text-sm">
                    <span className="text-navy-500">•</span>
                    <span className={`font-mono text-xs ${
                      log.color === 'cyan' ? 'text-cyan-400' :
                      log.color === 'green' ? 'text-green-400' :
                      'text-navy-400'
                    }`}>
                      [{log.status}]
                    </span>
                    <span className="text-navy-300 truncate">{log.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Chat Modal */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-navy-800 border border-navy-700 rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl shadow-cyan-400/10">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-navy-700">
              <div>
                <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
                  <span>TaskFlow AI Assistant</span>
                  <span className="inline-flex items-center px-2 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-xs text-cyan-400">
                    Powered by Claude
                  </span>
                </h2>
                <p className="text-sm text-navy-400">Natural language task management</p>
              </div>
              <button
                onClick={() => setShowChatModal(false)}
                className="w-10 h-10 rounded-full bg-navy-700 hover:bg-navy-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-navy-900/30">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-3xl mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Start Managing Tasks</h3>
                  <p className="text-navy-400 mb-6">Use natural language to create, list, update, or complete tasks</p>
                  <div className="grid grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {quickCommands.map((text, i) => (
                      <button
                        key={i}
                        onClick={() => setInputValue(text)}
                        className="px-4 py-3 bg-navy-700 border border-navy-600 text-white rounded-xl hover:border-cyan-400 transition-colors text-sm font-medium text-left"
                      >
                        {text}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-lg rounded-2xl px-6 py-4 ${
                          msg.sender === 'user'
                            ? 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white'
                            : msg.isError
                              ? 'bg-red-500/10 text-red-400 border-2 border-red-500/30'
                              : 'bg-navy-700 text-white border border-navy-600'
                        }`}
                      >
                        {msg.image && (
                          <img src={msg.image} alt="Uploaded" className="rounded-xl mb-3 max-h-48" />
                        )}
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                        {msg.tasksAffected && msg.tasksAffected.length > 0 && (
                          <div className="mt-2 text-xs opacity-75">
                            Tasks affected: {msg.tasksAffected.join(', ')}
                          </div>
                        )}
                        <p className={`text-xs mt-2 ${msg.sender === 'user' ? 'text-white/70' : 'text-navy-400'}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-navy-700 border border-navy-600 rounded-2xl px-6 py-4">
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Input */}
            <div className="p-6 border-t border-navy-700">
              {imagePreview && (
                <div className="mb-4 relative inline-block">
                  <img src={imagePreview} alt="Preview" className="rounded-xl max-h-32 border-2 border-cyan-400" />
                  <button
                    onClick={removeImage}
                    className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 text-white rounded-full hover:bg-red-600 font-bold"
                  >
                    ×
                  </button>
                </div>
              )}
              <form onSubmit={handleSubmit} className="flex space-x-3">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="w-12 h-12 bg-navy-700 border border-navy-600 rounded-xl hover:border-cyan-400 flex items-center justify-center transition-colors"
                >
                  <svg className="w-6 h-6 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </button>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type a command... (e.g., 'Add task: Review PR')"
                  className="flex-1 border border-navy-600 bg-navy-900 rounded-xl px-6 py-3 text-white placeholder-navy-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || (!inputValue.trim() && !selectedImage)}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl hover:from-cyan-600 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all flex items-center space-x-2"
                >
                  <span>Send</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      </div>
    </ProtectedRoute>
  )
}

export default Dashboard
