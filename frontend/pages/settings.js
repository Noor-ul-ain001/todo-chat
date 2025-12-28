import Head from 'next/head'
import { useState } from 'react'

export default function Settings() {
  const [activeTab, setActiveTab] = useState('account')
  const [userData, setUserData] = useState({
    name: 'Muhammad',
    email: 'muhammad@example.com',
    notifications: {
      email: true,
      push: true,
      sms: false
    },
    theme: 'dark',
    language: 'en'
  })

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setUserData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setUserData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <>
      <Head>
        <title>Settings - TaskFlow</title>
        <meta name="description" content="TaskFlow Settings" />
      </Head>

      {/* Header */}
      <div className="bg-navy-950 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
        <p className="text-navy-400 text-sm">Manage your account preferences</p>
      </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-4xl mx-auto">
            {/* Settings Tabs */}
            <div className="flex space-x-8 mb-8 border-b border-navy-700">
              {['account', 'notifications', 'appearance', 'security'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 px-1 capitalize font-medium ${
                    activeTab === tab
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-navy-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              {activeTab === 'account' && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Account Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-navy-300 text-sm mb-2">Full Name</label>
                      <input
                        type="text"
                        value={userData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="block text-navy-300 text-sm mb-2">Email Address</label>
                      <input
                        type="email"
                        value={userData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleSave}
                        className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Notification Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-medium">Email Notifications</h3>
                        <p className="text-navy-400 text-sm">Receive updates via email</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={userData.notifications.email}
                          onChange={(e) => handleInputChange('notifications.email', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-navy-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-medium">Push Notifications</h3>
                        <p className="text-navy-400 text-sm">Receive push notifications</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={userData.notifications.push}
                          onChange={(e) => handleInputChange('notifications.push', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-navy-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-medium">SMS Notifications</h3>
                        <p className="text-navy-400 text-sm">Receive updates via SMS</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={userData.notifications.sms}
                          onChange={(e) => handleInputChange('notifications.sms', e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-navy-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-400"></div>
                      </label>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleSave}
                        className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'appearance' && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Appearance</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-navy-300 text-sm mb-2">Theme</label>
                      <select
                        value={userData.theme}
                        onChange={(e) => handleInputChange('theme', e.target.value)}
                        className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      >
                        <option value="dark">Dark Theme</option>
                        <option value="light">Light Theme</option>
                        <option value="auto">System Default</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-navy-300 text-sm mb-2">Language</label>
                      <select
                        value={userData.language}
                        onChange={(e) => handleInputChange('language', e.target.value)}
                        className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                      </select>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleSave}
                        className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'security' && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Security</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-white font-medium mb-2">Change Password</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-navy-300 text-sm mb-2">Current Password</label>
                          <input
                            type="password"
                            className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                          />
                        </div>
                        <div>
                          <label className="block text-navy-300 text-sm mb-2">New Password</label>
                          <input
                            type="password"
                            className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleSave}
                        className="px-6 py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
                      >
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
    </>
  )
}