import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Bell, Shield, Moon, Globe, Mail, Lock, Smartphone, Database, HelpCircle, LogOut, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

export const Settings: React.FC = () => {
  const { user, logout, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  
  // Profile State
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    rollNumber: user?.rollNumber || '',
    department: user?.department || '',
    companyName: user?.companyName || '',
    industry: user?.industry || '',
    location: user?.location || ''
  });

  // Notification State
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    placements: true,
    applications: true,
    events: true,
    newsletter: false
  });

  // Security State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Preferences State
  const [preferences, setPreferences] = useState({
    language: 'English',
    timezone: 'UTC+5:30 (IST)',
    dateFormat: 'DD/MM/YYYY',
    theme: 'light'
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Globe }
  ];

  // Profile Handlers
  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    updateProfile(profileData);
    toast.success('Profile updated successfully!', {
      description: 'Your profile information has been saved.',
      duration: 3000
    });
  };

  // Notification Handlers
  const handleNotificationToggle = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
    toast.success(`${key.charAt(0).toUpperCase() + key.slice(1)} notifications ${value ? 'enabled' : 'disabled'}`, {
      duration: 2000
    });
  };

  // Security Handlers
  const handlePasswordChange = () => {
    if (!securityData.currentPassword) {
      toast.error('Please enter your current password');
      return;
    }
    if (!securityData.newPassword) {
      toast.error('Please enter a new password');
      return;
    }
    if (securityData.newPassword !== securityData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (securityData.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }

    // Simulate password update
    toast.success('Password updated successfully!', {
      description: 'Your password has been changed.',
      duration: 3000
    });
    
    setSecurityData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  const handleToggle2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    if (!twoFactorEnabled) {
      toast.success('Two-Factor Authentication Enabled', {
        description: 'Your account is now more secure with 2FA.',
        duration: 3000
      });
    } else {
      toast.info('Two-Factor Authentication Disabled', {
        description: '2FA has been turned off for your account.',
        duration: 3000
      });
    }
  };

  // Preferences Handlers
  const handlePreferenceChange = (field: string, value: string) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleSavePreferences = () => {
    toast.success('Preferences saved successfully!', {
      description: 'Your preferences have been updated.',
      duration: 3000
    });
  };

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      logout();
      toast.info('Logged out successfully', {
        description: 'See you soon!',
        duration: 2000
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Settings</h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                    ${activeTab === tab.id
                      ? 'bg-[rgb(var(--color-primary)/0.1)] text-[rgb(var(--color-primary))]'
                      : 'hover:bg-[rgb(var(--color-border)/0.5)] text-[rgb(var(--color-text-secondary))]'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-8">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="mb-1 font-bold">Profile Information</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Update your personal information
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input
                      value={profileData.name}
                      onChange={(e) => handleProfileChange('name', e.target.value)}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <Input
                      value={profileData.email}
                      onChange={(e) => handleProfileChange('email', e.target.value)}
                      placeholder="your.email@example.com"
                      type="email"
                    />
                  </div>

                  {user?.role === 'student' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2">Roll Number</label>
                        <Input
                          value={profileData.rollNumber}
                          onChange={(e) => handleProfileChange('rollNumber', e.target.value)}
                          placeholder="CS2021001"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Department</label>
                        <Input
                          value={profileData.department}
                          onChange={(e) => handleProfileChange('department', e.target.value)}
                          placeholder="Computer Science"
                        />
                      </div>
                    </>
                  )}

                  {user?.role === 'company' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-2">Company Name</label>
                        <Input
                          value={profileData.companyName}
                          onChange={(e) => handleProfileChange('companyName', e.target.value)}
                          placeholder="TechCorp Inc."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Industry</label>
                        <Input
                          value={profileData.industry}
                          onChange={(e) => handleProfileChange('industry', e.target.value)}
                          placeholder="Information Technology"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Location</label>
                        <Input
                          value={profileData.location}
                          onChange={(e) => handleProfileChange('location', e.target.value)}
                          placeholder="San Francisco, CA"
                        />
                      </div>
                    </>
                  )}
                </div>

                <div className="pt-4 border-t border-[rgb(var(--color-border))]">
                  <Button variant="primary" onClick={handleSaveProfile}>
                    <Check className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="mb-1 font-bold">Notification Preferences</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Choose how you want to be notified
                  </p>
                </div>

                <div className="space-y-4">
                  {Object.entries(notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-3 border-b border-[rgb(var(--color-border))] last:border-0">
                      <div>
                        <div className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                        <div className="text-sm text-[rgb(var(--color-text-secondary))]">
                          Receive {key} notifications
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => handleNotificationToggle(key, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-[rgb(var(--color-border))] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[rgb(var(--color-primary))]"></div>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[rgb(var(--color-border))]">
                  <p className="text-sm text-[rgb(var(--color-success))] flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Notification preferences are saved automatically
                  </p>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h2 className="mb-1 font-bold">Security Settings</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Manage your account security
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Current Password</label>
                    <Input 
                      type="password" 
                      placeholder="Enter current password"
                      value={securityData.currentPassword}
                      onChange={(e) => setSecurityData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">New Password</label>
                    <Input 
                      type="password" 
                      placeholder="Enter new password (min 8 characters)"
                      value={securityData.newPassword}
                      onChange={(e) => setSecurityData(prev => ({ ...prev, newPassword: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm Password</label>
                    <Input 
                      type="password" 
                      placeholder="Confirm new password"
                      value={securityData.confirmPassword}
                      onChange={(e) => setSecurityData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[rgb(var(--color-border))]">
                  <Button variant="primary" onClick={handlePasswordChange}>
                    <Lock className="w-4 h-4 mr-2" />
                    Update Password
                  </Button>
                </div>

                <div className="pt-6 border-t border-[rgb(var(--color-border))]">
                  <h3 className="mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Two-Factor Authentication
                  </h3>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                    Add an extra layer of security to your account
                  </p>
                  <div className="flex items-center gap-4">
                    <Button 
                      variant={twoFactorEnabled ? "secondary" : "primary"} 
                      onClick={handleToggle2FA}
                    >
                      {twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                    </Button>
                    {twoFactorEnabled && (
                      <span className="text-sm text-[rgb(var(--color-success))] flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        2FA is currently enabled
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Preferences */}
            {activeTab === 'preferences' && (
              <div className="space-y-6">
                <div>
                  <h2 className="mb-1 font-bold">General Preferences</h2>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                    Customize your experience
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="py-3 border-b border-[rgb(var(--color-border))]">
                    <div className="font-medium mb-2">Language</div>
                    <select 
                      value={preferences.language}
                      onChange={(e) => handlePreferenceChange('language', e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))]"
                    >
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                      <option>Hindi</option>
                    </select>
                  </div>

                  <div className="py-3 border-b border-[rgb(var(--color-border))]">
                    <div className="font-medium mb-2">Time Zone</div>
                    <select 
                      value={preferences.timezone}
                      onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))]"
                    >
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC+0 (GMT)</option>
                      <option>UTC+5:30 (IST)</option>
                      <option>UTC+8 (China Standard Time)</option>
                    </select>
                  </div>

                  <div className="py-3 border-b border-[rgb(var(--color-border))]">
                    <div className="font-medium mb-2">Date Format</div>
                    <select 
                      value={preferences.dateFormat}
                      onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))]"
                    >
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>

                  <div className="py-3">
                    <div className="font-medium mb-2">Theme</div>
                    <select 
                      value={preferences.theme}
                      onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] text-[rgb(var(--color-text-primary))]"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="auto">Auto (System)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 border-t border-[rgb(var(--color-border))]">
                  <Button variant="primary" onClick={handleSavePreferences}>
                    <Check className="w-4 h-4 mr-2" />
                    Save Preferences
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Danger Zone */}
          <div className="mt-6 bg-red-500/5 rounded-2xl border border-red-500/20 p-6">
            <h3 className="text-red-600 mb-2">Danger Zone</h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
              Once you log out, you'll need to sign in again
            </p>
            <Button variant="secondary" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
