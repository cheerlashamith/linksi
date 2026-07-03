import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Phone, MapPin, Building2, Calendar, Save, Camera, Shield, Key } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';

interface AdminProfileSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminProfileSettings({ isOpen, onClose }: AdminProfileSettingsProps) {
  const { user, updateProfile } = useAuth();
  
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Admin User',
    email: user?.email || 'admin@linksi.com',
    phone: '+91 98765 43210',
    department: 'Administration',
    location: 'Mumbai, Maharashtra',
    joinDate: 'January 15, 2024',
    bio: 'System Administrator managing student placements and platform operations.'
  });

  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSecurityChange = (field: string, value: string) => {
    setSecurityData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    updateProfile({ name: profileData.name, email: profileData.email });
    toast.success('Profile updated successfully!', {
      description: 'Your profile information has been saved.',
      duration: 3000
    });
  };

  const handleChangePassword = () => {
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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-[101] p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glossy-card w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 bg-[rgb(var(--color-surface))] border-b border-[rgb(var(--color-border))] p-6 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">Admin Profile Settings</h2>
                  <p className="text-sm text-[rgb(var(--color-text-tertiary))] mt-1">Manage your admin account and preferences</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                {/* Profile Picture Section */}
                <div className="flex items-center gap-6 p-6 rounded-xl bg-[rgb(var(--color-surface-raised))]">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white text-3xl font-bold">
                      {profileData.name.charAt(0)}
                    </div>
                    <button className="absolute bottom-0 right-0 p-2 rounded-full bg-[rgb(var(--color-primary))] text-white hover:bg-[rgb(var(--color-primary-hover))] transition-colors shadow-lg">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">{profileData.name}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">{profileData.email}</p>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Joined {profileData.joinDate}
                    </p>
                  </div>
                </div>

                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={(e) => handleProfileChange('name', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleProfileChange('email', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => handleProfileChange('phone', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Department
                      </label>
                      <input
                        type="text"
                        value={profileData.department}
                        onChange={(e) => handleProfileChange('department', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Location
                      </label>
                      <input
                        type="text"
                        value={profileData.location}
                        onChange={(e) => handleProfileChange('location', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Bio
                      </label>
                      <textarea
                        value={profileData.bio}
                        onChange={(e) => handleProfileChange('bio', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all resize-none"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={handleSaveProfile}
                      className="px-6 py-2.5 bg-[rgb(var(--color-primary))] text-white rounded-lg font-medium hover:bg-[rgb(var(--color-primary-hover))] transition-colors flex items-center gap-2"
                    >
                      <Save className="w-4 h-4" />
                      Save Profile
                    </button>
                  </div>
                </div>

                {/* Security Settings */}
                <div className="border-t border-[rgb(var(--color-border))] pt-6">
                  <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[rgb(var(--color-primary))]" />
                    Security Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Current Password
                      </label>
                      <input
                        type="password"
                        value={securityData.currentPassword}
                        onChange={(e) => handleSecurityChange('currentPassword', e.target.value)}
                        placeholder="Enter current password"
                        className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                          New Password
                        </label>
                        <input
                          type="password"
                          value={securityData.newPassword}
                          onChange={(e) => handleSecurityChange('newPassword', e.target.value)}
                          placeholder="Enter new password"
                          className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={securityData.confirmPassword}
                          onChange={(e) => handleSecurityChange('confirmPassword', e.target.value)}
                          placeholder="Confirm new password"
                          className="w-full px-4 py-2.5 rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] transition-all"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={handleChangePassword}
                        className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                      >
                        <Key className="w-4 h-4" />
                        Change Password
                      </button>
                    </div>
                  </div>
                </div>

                {/* Account Statistics */}
                <div className="border-t border-[rgb(var(--color-border))] pt-6">
                  <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4">
                    Account Statistics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-[#C8102E]/10 border border-[#C8102E]/20">
                      <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Total Users Managed</p>
                      <p className="text-2xl font-bold text-[#C8102E] mt-1">1,248</p>
                    </div>
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <p className="text-sm text-[rgb(var(--color-text-tertiary))]">Active Sessions</p>
                      <p className="text-2xl font-bold text-green-600 mt-1">47</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#C8102E]/10 border border-[#C8102E]/20">
                      <p className="text-sm text-[rgb(var(--color-text-tertiary))]">System Actions</p>
                      <p className="text-2xl font-bold text-[#C8102E] mt-1">3,429</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="sticky bottom-0 bg-[rgb(var(--color-surface))] border-t border-[rgb(var(--color-border))] p-6 flex justify-between">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 border border-[rgb(var(--color-border))] rounded-lg font-medium text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-6 py-2.5 bg-[rgb(var(--color-primary))] text-white rounded-lg font-medium hover:bg-[rgb(var(--color-primary-hover))] transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save All Changes
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}