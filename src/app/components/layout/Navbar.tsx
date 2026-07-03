import React, { useState } from 'react';
import { Bell, Settings, HelpCircle, Moon, Sun, Menu, LogOut, User, BookOpen, MessageSquare, FileText, Mail, CheckCircle, AlertCircle, Info, Palette, Lock, Globe, Shield } from 'lucide-react';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { RecentActivity } from '../ui/RecentActivity';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../../contexts/AuthContext';
import { AdminProfileSettings } from '../admin/AdminProfileSettings';
import linksiLogo from 'figma:asset/09fb73a29a84a05d3eb80a386c73d0f7553a9e4b.png';

export interface NavbarProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  onMenuToggle?: () => void;
  onNavigate?: (module: string) => void;
  children?: React.ReactNode;
}

export function Navbar({ theme, onThemeToggle, onMenuToggle, onNavigate, children }: NavbarProps) {
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      logout();
    }
  };

  const getRoleName = (role: string) => {
    switch (role) {
      case 'student': return 'Student';
      case 'company': return 'Company';
      case 'admin': return 'Administrator';
      case 'tpo': return 'Training & Placement Officer';
      default: return 'User';
    }
  };

  return (
    <nav className="glossy-header h-14 md:h-16 fixed top-0 left-0 right-0 z-[9999]">
      <div className="h-full px-4 sm:px-6 md:px-8 flex items-center justify-between w-full max-w-[1920px] mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.img
            src={linksiLogo}
            alt="Linksi"
            className="h-8 sm:h-9 md:h-10 w-auto object-contain"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.3 }}
          />
          <div className="hidden sm:block">
            <h1 className="text-sm md:text-base font-semibold text-[rgb(var(--color-text-primary))]">
              Linksi
            </h1>
            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
              WHERE EXPERTISE MEETS CONNECTIVITY
            </p>
          </div>
        </div>
        
        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Global Search - Hidden for Admin */}
          {user?.role !== 'admin' && children}
          
          {/* Recent Activity - Hidden for Admin */}
          {user?.role !== 'admin' && onNavigate && <RecentActivity onNavigate={onNavigate} />}
          
          {/* Theme Toggle */}
          <motion.button
            onClick={onThemeToggle}
            className="glossy-button p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200"
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </motion.button>

          {/* Admin Notifications - Only for admin */}
          {user?.role === 'admin' && (
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowSettings(false);
                }}
                className="p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200 relative"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 sm:top-1.5 right-1 sm:right-1.5 w-2 h-2 bg-[rgb(var(--color-error))] rounded-full"></span>
              </button>

              {/* Admin Notifications Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowNotifications(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="glossy-menu absolute right-0 top-full mt-2 w-96 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-[rgb(var(--color-border))] flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">Admin Notifications</h3>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">You have 5 unread notifications</p>
                        </div>
                        <button className="text-xs text-[rgb(var(--color-primary))] font-medium hover:underline">
                          Mark all as read
                        </button>
                      </div>
                      <div className="p-2 max-h-96 overflow-y-auto">
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-red-500 bg-red-500/5">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                              <AlertCircle className="w-5 h-5 text-red-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">System Alert</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Server maintenance scheduled for tonight</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">1 hour ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-[#C8102E] bg-[#C8102E]/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center flex-shrink-0">
                              <User className="w-5 h-5 text-[#C8102E]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">New User Registration</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">15 new students registered today</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">2 hours ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-green-500 bg-green-500/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Placement Update</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">5 students placed this week</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">5 hours ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-[#C8102E] bg-[#C8102E]/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center flex-shrink-0">
                              <Settings className="w-5 h-5 text-[#C8102E]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Security Alert</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Multiple failed login attempts detected</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">1 day ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-orange-500 bg-orange-500/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                              <Info className="w-5 h-5 text-orange-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Data Backup</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Weekly data backup completed successfully</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">2 days ago</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 border-t border-[rgb(var(--color-border))]">
                        <button className="w-full text-center text-sm text-[rgb(var(--color-primary))] font-medium hover:underline">
                          View All Notifications
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Admin Settings - Only for admin */}
          {user?.role === 'admin' && (
            <div className="relative">
              <button
                onClick={() => {
                  onNavigate?.('admin-settings');
                }}
                className="p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200"
              >
                <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          )}
          
          {/* Help - Hidden for admin */}
          {user?.role !== 'admin' && (
            <div className="relative hidden md:block">
              <button
                onClick={() => {
                  setShowHelp(!showHelp);
                  setShowNotifications(false);
                  setShowSettings(false);
                }}
                className="p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200"
              >
                <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Help Dropdown */}
              <AnimatePresence>
                {showHelp && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowHelp(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="glossy-menu absolute right-0 top-full mt-2 w-80 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-[rgb(var(--color-border))]">
                        <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">Help & Support</h3>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Get assistance and resources</p>
                      </div>
                      <div className="p-2 max-h-96 overflow-y-auto">
                        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left">
                          <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-[#C8102E]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Documentation</p>
                            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Browse user guides</p>
                          </div>
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left">
                          <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                            <MessageSquare className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Live Chat</p>
                            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Chat with support</p>
                          </div>
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left">
                          <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-[#C8102E]" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">FAQs</p>
                            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Common questions</p>
                          </div>
                        </button>
                        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left">
                          <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                            <Mail className="w-5 h-5 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Email Support</p>
                            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">support@linksi.com</p>
                          </div>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
          
          {/* Notifications - Hidden for admin */}
          {user?.role !== 'admin' && (
            <div className="relative hidden sm:block">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowHelp(false);
                  setShowSettings(false);
                }}
                className="p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200 relative"
              >
                <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute top-1 sm:top-1.5 right-1 sm:right-1.5 w-2 h-2 bg-[rgb(var(--color-error))] rounded-full"></span>
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowNotifications(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="glossy-menu absolute right-0 top-full mt-2 w-96 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-[rgb(var(--color-border))] flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">Notifications</h3>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">You have 3 unread notifications</p>
                        </div>
                        <button className="text-xs text-[rgb(var(--color-primary))] font-medium hover:underline">
                          Mark all as read
                        </button>
                      </div>
                      <div className="p-2 max-h-96 overflow-y-auto">
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-[#C8102E] bg-[#C8102E]/5">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center flex-shrink-0">
                              <CheckCircle className="w-5 h-5 text-[#C8102E]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Application Accepted</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Your application to TechCorp has been accepted!</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">2 hours ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-green-500 bg-green-500/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
                              <Info className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">New Job Posted</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">A new job matching your profile has been posted</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">5 hours ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer border-l-2 border-orange-500 bg-orange-500/5 mt-2">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                              <AlertCircle className="w-5 h-5 text-orange-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Profile Incomplete</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Complete your profile to get better recommendations</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">1 day ago</p>
                            </div>
                          </div>
                        </div>
                        <div className="px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors cursor-pointer mt-2 opacity-60">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gray-500/10 flex items-center justify-center flex-shrink-0">
                              <Info className="w-5 h-5 text-gray-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">System Update</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">New features have been added to the platform</p>
                              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-2">2 days ago</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 border-t border-[rgb(var(--color-border))]">
                        <button className="w-full text-center text-sm text-[rgb(var(--color-primary))] font-medium hover:underline">
                          View All Notifications
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          )}
          
          {/* Settings - Hidden for admin */}
          {user?.role !== 'admin' && (
          <div className="relative">
            <button
              onClick={() => {
                setShowSettings(!showSettings);
                setShowHelp(false);
                setShowNotifications(false);
              }}
              className="p-1.5 sm:p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200"
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Settings Dropdown */}
            <AnimatePresence>
              {showSettings && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowSettings(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="glossy-menu absolute right-0 top-full mt-2 w-80 z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-[rgb(var(--color-border))]">
                      <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">Settings</h3>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Manage your preferences</p>
                    </div>
                    <div className="p-2 max-h-96 overflow-y-auto">
                      <button 
                        onClick={() => {
                          onNavigate?.('settings');
                          setShowSettings(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-[#C8102E]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Account Settings</p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Manage your account</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => {
                          onNavigate?.('settings');
                          setShowSettings(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center">
                          <Palette className="w-5 h-5 text-pink-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Appearance</p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Theme and display</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => {
                          onNavigate?.('settings');
                          setShowSettings(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-[#C8102E]/10 flex items-center justify-center">
                          <Bell className="w-5 h-5 text-[#C8102E]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Notifications</p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Manage alerts</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => {
                          onNavigate?.('settings');
                          setShowSettings(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                          <Lock className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Privacy & Security</p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Control your data</p>
                        </div>
                      </button>
                      <button 
                        onClick={() => {
                          onNavigate?.('settings');
                          setShowSettings(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-left"
                      >
                        <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">Language & Region</p>
                          <p className="text-xs text-[rgb(var(--color-text-tertiary))]">English (US)</p>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          )}
          
          {/* User Profile */}
          <div className="ml-2 pl-2 border-l border-[rgb(var(--color-border))] relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-md hover:bg-[rgb(var(--color-border-subtle))] transition-colors duration-200"
            >
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
              ) : (
                <Avatar name={user?.name || 'User'} size="sm" />
              )}
              <div className="text-left hidden lg:block">
                <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                  {user ? getRoleName(user.role) : ''}
                </p>
              </div>
            </button>

            {/* User Dropdown Menu */}
            <AnimatePresence>
              {showUserMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowUserMenu(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="glossy-menu absolute right-0 top-full mt-2 w-56 z-50 overflow-hidden"
                  >
                    <div className="p-3 border-b border-[rgb(var(--color-border))]">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">{user?.email}</p>
                    </div>
                    <div className="p-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Log Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Menu Toggle */}
        {onMenuToggle && (
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-md text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Admin Profile Settings Modal */}
      {user?.role === 'admin' && (
        <AdminProfileSettings 
          isOpen={showProfileSettings} 
          onClose={() => setShowProfileSettings(false)} 
        />
      )}
    </nav>
  );
}