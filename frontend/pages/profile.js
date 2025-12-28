import Head from 'next/head'
import { useState } from 'react'

export default function Profile() {
  const [userData, setUserData] = useState({
    name: 'Muhammad',
    email: 'muhammad@example.com',
    role: 'Administrator',
    joinDate: 'Jan 15, 2024',
    bio: 'Senior project manager with expertise in AI integration and task automation.',
    location: 'San Francisco, CA',
    website: 'https://muhammad.dev',
    tasksCompleted: 127,
    projectsManaged: 24,
    streak: 15
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({...userData})

  const handleEditToggle = () => {
    if (isEditing) {
      // Save changes
      setUserData(editData)
    }
    setIsEditing(!isEditing)
  }

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <>
      <Head>
        <title>Profile - TaskFlow</title>
        <meta name="description" content="TaskFlow Profile" />
      </Head>

      {/* Header */}
      <div className="bg-navy-950 px-8 py-6">
        <h1 className="text-3xl font-bold text-white mb-1">Profile</h1>
        <p className="text-navy-400 text-sm">Manage your personal information</p>
      </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-navy-800/50 border border-navy-700 rounded-2xl p-6 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Profile Picture and Info */}
                <div className="md:w-1/3 flex flex-col items-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 mb-4 flex items-center justify-center">
                    <span className="text-4xl font-bold text-white">{userData.name.charAt(0)}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">{userData.name}</h2>
                  <p className="text-cyan-400">{userData.role}</p>
                  <p className="text-navy-400 text-sm mt-1">Member since {userData.joinDate}</p>
                  
                  <div className="mt-6 w-full">
                    <button
                      onClick={handleEditToggle}
                      className="w-full py-2.5 bg-cyan-400 text-navy-900 rounded-lg font-semibold hover:bg-cyan-300 transition-colors"
                    >
                      {isEditing ? 'Save Changes' : 'Edit Profile'}
                    </button>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="md:w-2/3">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-3">Personal Information</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-navy-300 text-sm mb-1">Full Name</label>
                          {isEditing ? (
                            <input
                              type="text"
                              value={editData.name}
                              onChange={(e) => handleInputChange('name', e.target.value)}
                              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                          ) : (
                            <p className="text-white">{userData.name}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-navy-300 text-sm mb-1">Email</label>
                          {isEditing ? (
                            <input
                              type="email"
                              value={editData.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                          ) : (
                            <p className="text-white">{userData.email}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-navy-300 text-sm mb-1">Location</label>
                          {isEditing ? (
                            <input
                              type="text"
                              value={editData.location}
                              onChange={(e) => handleInputChange('location', e.target.value)}
                              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                          ) : (
                            <p className="text-white">{userData.location}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-navy-300 text-sm mb-1">Website</label>
                          {isEditing ? (
                            <input
                              type="text"
                              value={editData.website}
                              onChange={(e) => handleInputChange('website', e.target.value)}
                              className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            />
                          ) : (
                            <p className="text-white">{userData.website}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white mb-3">About</h3>
                      {isEditing ? (
                        <textarea
                          value={editData.bio}
                          onChange={(e) => handleInputChange('bio', e.target.value)}
                          rows="4"
                          className="w-full bg-navy-900 border border-navy-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />
                      ) : (
                        <p className="text-white">{userData.bio}</p>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white mb-3">Statistics</h3>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-navy-900/50 border border-navy-700 rounded-xl p-4 text-center">
                          <p className="text-2xl font-bold text-cyan-400">{userData.tasksCompleted}</p>
                          <p className="text-navy-400 text-sm">Tasks Completed</p>
                        </div>
                        <div className="bg-navy-900/50 border border-navy-700 rounded-xl p-4 text-center">
                          <p className="text-2xl font-bold text-cyan-400">{userData.projectsManaged}</p>
                          <p className="text-navy-400 text-sm">Projects</p>
                        </div>
                        <div className="bg-navy-900/50 border border-navy-700 rounded-xl p-4 text-center">
                          <p className="text-2xl font-bold text-cyan-400">{userData.streak} days</p>
                          <p className="text-navy-400 text-sm">Streak</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </>
  )
}