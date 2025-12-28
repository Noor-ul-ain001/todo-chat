import Head from 'next/head'
import { useState, useEffect, useRef } from 'react'

export default function Chat() {
  // User state
  const [userId] = useState('user_123')
  const [conversationId, setConversationId] = useState(null)

  // Chat state
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Image upload state
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const fileInputRef = useRef(null)
  const messagesEndRef = useRef(null)

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  // Auto-scroll chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleImageSelect = (e) => {
    const file = e.target.files[0]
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
        setImagePreview(reader.result)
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if ((!inputValue.trim() && !selectedImage) || isLoading) return

    const currentInput = inputValue
    const currentImagePreview = imagePreview
    const modality = selectedImage ? 'image' : 'text'

    const userMessage = {
      id: Date.now(),
      text: inputValue || (selectedImage ? 'Uploaded an image' : ''),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString(),
      image: currentImagePreview,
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

      const botMessage = {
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
    } catch (error) {
      console.error('API Error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        text: error.message || 'Sorry, I encountered an error. Please make sure the backend server is running.',
        sender: 'bot',
        isError: true,
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const callBackendAPI = async (message, imageData, modality) => {
    const metadata = {}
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

  const quickCommands = [
    "Add new task: Review code",
    "Show pending tasks",
    "List all my tasks",
    "Add task: Buy groceries"
  ]

  return (
    <>
      <Head>
        <title>Chat - TaskFlow</title>
        <meta name="description" content="TaskFlow AI Assistant" />
      </Head>

      {/* Header */}
      <div className="bg-navy-950 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1 flex items-center space-x-2">
              <span>TaskFlow AI Assistant</span>
              <span className="inline-flex items-center px-2 py-1 bg-cyan-400/10 border border-cyan-400/30 rounded-full text-xs text-cyan-400">
                Powered by Groq
              </span>
            </h1>
            <p className="text-navy-400 text-sm">Natural language task management</p>
          </div>
          {conversationId && (
            <div className="text-navy-400 text-sm">
              Conversation ID: {conversationId}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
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
                      <div className="mt-2 text-xs opacity-75 flex items-center space-x-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>Tasks affected: {msg.tasksAffected.join(', ')}</span>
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
        <div className="p-6 border-t border-navy-700 bg-navy-900/50">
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
              className="w-12 h-12 bg-navy-700 border border-navy-600 rounded-xl hover:border-cyan-400 flex items-center justify-center transition-colors disabled:opacity-50"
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
    </>
  )
}
