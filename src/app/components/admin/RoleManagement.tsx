import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Users,
  Settings,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Save,
  Copy,
  AlertCircle,
  CheckCircle,
  GraduationCap,
  Building2,
  Briefcase,
  UserCog,
  FileText,
  BarChart3,
  Bell,
  MessageSquare,
  Calendar,
  Database,
  Globe
} from 'lucide-react';

interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'users' | 'content' | 'analytics' | 'system';
}

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: string[];
  isSystem: boolean;
  createdDate: string;
  color: string;
}

const allPermissions: Permission[] = [
  // User Management
  { id: 'view_users', name: 'View Users', description: 'View user profiles and lists', category: 'users' },
  { id: 'create_users', name: 'Create Users', description: 'Add new users to the system', category: 'users' },
  { id: 'edit_users', name: 'Edit Users', description: 'Modify user information', category: 'users' },
  { id: 'delete_users', name: 'Delete Users', description: 'Remove users from system', category: 'users' },
  { id: 'manage_roles', name: 'Manage Roles', description: 'Assign and modify user roles', category: 'users' },
  
  // Content Management
  { id: 'view_content', name: 'View Content', description: 'Access platform content', category: 'content' },
  { id: 'create_content', name: 'Create Content', description: 'Create new content', category: 'content' },
  { id: 'edit_content', name: 'Edit Content', description: 'Modify existing content', category: 'content' },
  { id: 'delete_content', name: 'Delete Content', description: 'Remove content', category: 'content' },
  { id: 'publish_content', name: 'Publish Content', description: 'Make content live', category: 'content' },
  
  // Analytics & Reports
  { id: 'view_analytics', name: 'View Analytics', description: 'Access analytics dashboard', category: 'analytics' },
  { id: 'export_reports', name: 'Export Reports', description: 'Download reports and data', category: 'analytics' },
  { id: 'advanced_analytics', name: 'Advanced Analytics', description: 'Access detailed analytics', category: 'analytics' },
  
  // System Settings
  { id: 'system_settings', name: 'System Settings', description: 'Modify system configuration', category: 'system' },
  { id: 'security_settings', name: 'Security Settings', description: 'Manage security policies', category: 'system' },
  { id: 'backup_restore', name: 'Backup & Restore', description: 'Manage system backups', category: 'system' },
  { id: 'view_logs', name: 'View Logs', description: 'Access system logs', category: 'system' },
  { id: 'manage_integrations', name: 'Manage Integrations', description: 'Configure third-party services', category: 'system' }
];

const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    description: 'Full system access with all permissions',
    userCount: 2,
    permissions: allPermissions.map(p => p.id),
    isSystem: true,
    createdDate: '2023-01-01',
    color: 'red'
  },
  {
    id: '2',
    name: 'Admin',
    description: 'System administrator with limited restrictions',
    userCount: 5,
    permissions: ['view_users', 'edit_users', 'view_content', 'edit_content', 'view_analytics', 'export_reports'],
    isSystem: true,
    createdDate: '2023-01-01',
    color: 'orange'
  },
  {
    id: '3',
    name: 'TPO Officer',
    description: 'Training and Placement Officer role',
    userCount: 12,
    permissions: ['view_users', 'create_users', 'view_content', 'create_content', 'view_analytics', 'export_reports'],
    isSystem: true,
    createdDate: '2023-01-01',
    color: 'green'
  },
  {
    id: '4',
    name: 'Company Recruiter',
    description: 'Corporate recruiter access',
    userCount: 45,
    permissions: ['view_users', 'view_content', 'view_analytics'],
    isSystem: true,
    createdDate: '2023-01-01',
    color: 'purple'
  },
  {
    id: '5',
    name: 'Student',
    description: 'Student user with basic access',
    userCount: 892,
    permissions: ['view_content', 'view_analytics'],
    isSystem: true,
    createdDate: '2023-01-01',
    color: 'blue'
  },
  {
    id: '6',
    name: 'Content Manager',
    description: 'Manages platform content and resources',
    userCount: 3,
    permissions: ['view_content', 'create_content', 'edit_content', 'publish_content'],
    isSystem: false,
    createdDate: '2024-01-15',
    color: 'indigo'
  }
];

export function RoleManagement() {
  const [roles] = useState<Role[]>(mockRoles);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showRoleDetails, setShowRoleDetails] = useState(false);
  const [showCreateRole, setShowCreateRole] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [newRoleName, setNewRoleName] = useState('');
  const [newRoleDescription, setNewRoleDescription] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'users':
        return <Users className="w-4 h-4 text-[#C8102E]" />;
      case 'content':
        return <FileText className="w-4 h-4 text-green-600" />;
      case 'analytics':
        return <BarChart3 className="w-4 h-4 text-[#C8102E]" />;
      case 'system':
        return <Settings className="w-4 h-4 text-orange-600" />;
      default:
        return null;
    }
  };

  const getCategoryIconLarge = (category: string) => {
    switch (category) {
      case 'users':
        return <Users className="w-5 h-5 text-[#C8102E]" />;
      case 'content':
        return <FileText className="w-5 h-5 text-green-600" />;
      case 'analytics':
        return <BarChart3 className="w-5 h-5 text-[#C8102E]" />;
      case 'system':
        return <Settings className="w-5 h-5 text-orange-600" />;
      default:
        return null;
    }
  };

  const handleTogglePermission = (permissionId: string) => {
    setSelectedPermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(p => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  const handleCreateRole = () => {
    setNewRoleName('');
    setNewRoleDescription('');
    setSelectedPermissions([]);
    setShowCreateRole(true);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setNewRoleName(role.name);
    setNewRoleDescription(role.description);
    setSelectedPermissions(role.permissions);
    setShowCreateRole(true);
  };

  const stats = {
    totalRoles: roles.length,
    systemRoles: roles.filter(r => r.isSystem).length,
    customRoles: roles.filter(r => !r.isSystem).length,
    totalUsers: roles.reduce((sum, r) => sum + r.userCount, 0)
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))] mb-1">Role Management</h1>
          <p className="text-sm text-[rgb(var(--color-text-tertiary))]">
            Configure roles and manage permissions across the platform
          </p>
        </div>
        <motion.button
          onClick={handleCreateRole}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-[rgb(var(--color-primary))] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Role
        </motion.button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-5 h-5 text-[#C8102E]" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Total</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalRoles}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">All Roles</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Lock className="w-5 h-5 text-[#C8102E]" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">System</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.systemRoles}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">System Roles</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <UserCog className="w-5 h-5 text-green-600" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Custom</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.customRoles}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Custom Roles</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 text-orange-600" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Users</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.totalUsers}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Total Users</p>
        </motion.div>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role, index) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -4 }}
            className="glossy-card p-6 rounded-xl cursor-pointer group"
            onClick={() => {
              setSelectedRole(role);
              setShowRoleDetails(true);
            }}
          >
            {/* Role Header */}
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-${role.color}-500/10 flex items-center justify-center`}>
                <Shield className={`w-6 h-6 text-${role.color}-600`} />
              </div>
              {role.isSystem && (
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-500/10 text-gray-600 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  System
                </span>
              )}
            </div>

            {/* Role Info */}
            <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))] mb-2">
              {role.name}
            </h3>
            <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4 line-clamp-2">
              {role.description}
            </p>

            {/* Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--color-border))]">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                  {role.userCount} users
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                <span className="text-sm text-[rgb(var(--color-text-secondary))]">
                  {role.permissions.length} permissions
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mt-4 transition-opacity">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditRole(role);
                }}
                className="flex-1 px-3 py-2 bg-[#C8102E] text-white rounded-lg text-sm font-medium hover:bg-[#9B0020] transition-colors"
              >
                Edit
              </motion.button>
              {!role.isSystem && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Permission Matrix */}
      <div className="glossy-card p-6 rounded-xl">
        <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))] mb-4">Permission Matrix</h2>
        <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-6">
          Overview of all permissions across different roles
        </p>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgb(var(--color-border))]">
                <th className="px-4 py-3 text-left text-sm font-medium text-[rgb(var(--color-text-secondary))]">
                  Permission
                </th>
                {roles.map(role => (
                  <th key={role.id} className="px-4 py-3 text-center text-sm font-medium text-[rgb(var(--color-text-secondary))]">
                    <div className="flex flex-col items-center gap-1">
                      <span>{role.name}</span>
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        {role.userCount} users
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(
                allPermissions.reduce((acc, perm) => {
                  if (!acc[perm.category]) acc[perm.category] = [];
                  acc[perm.category].push(perm);
                  return acc;
                }, {} as Record<string, Permission[]>)
              ).flatMap(([category, permissions]) => [
                <tr key={`category-${category}`} className="bg-[rgb(var(--color-border-subtle))]">
                  <td colSpan={roles.length + 1} className="px-4 py-2">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(category)}
                      <span className="text-sm font-semibold text-[rgb(var(--color-text-primary))] uppercase">
                        {category}
                      </span>
                    </div>
                  </td>
                </tr>,
                ...permissions.map((perm) => (
                  <tr key={perm.id} className="border-b border-[rgb(var(--color-border))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                          {perm.name}
                        </p>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                          {perm.description}
                        </p>
                      </div>
                    </td>
                    {roles.map(role => (
                      <td key={role.id} className="px-4 py-3 text-center">
                        {role.permissions.includes(perm.id) ? (
                          <Check className="w-5 h-5 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-400 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ])}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Details Modal */}
      <AnimatePresence>
        {showRoleDetails && selectedRole && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowRoleDetails(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div 
                className="w-full max-w-2xl max-h-[85vh] glossy-card rounded-xl pointer-events-auto flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
              {/* Fixed Header */}
              <div className="flex items-center justify-between p-6 pb-4 border-b border-[rgb(var(--color-border))]">
                <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">Role Details</h2>
                <button
                  onClick={() => setShowRoleDetails(false)}
                  className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto flex-1 p-6">
                <div className="space-y-6">
                  {/* Role Header */}
                  <div className="flex items-center gap-4 p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                    <div className={`w-16 h-16 rounded-xl bg-${selectedRole.color}-500/10 flex items-center justify-center`}>
                      <Shield className={`w-8 h-8 text-${selectedRole.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{selectedRole.name}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-tertiary))]">{selectedRole.description}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#C8102E]/10 text-[#C8102E]">
                          {selectedRole.userCount} Users
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                          {selectedRole.permissions.length} Permissions
                        </span>
                        {selectedRole.isSystem && (
                          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-500/10 text-gray-600 flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            System Role
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Permissions List */}
                  <div>
                    <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4">Permissions</h3>
                    <div className="space-y-4">
                      {Object.entries(
                        allPermissions
                          .filter(p => selectedRole.permissions.includes(p.id))
                          .reduce((acc, perm) => {
                            if (!acc[perm.category]) acc[perm.category] = [];
                            acc[perm.category].push(perm);
                            return acc;
                          }, {} as Record<string, Permission[]>)
                      ).map(([category, permissions]) => (
                        <div key={category}>
                          <div className="flex items-center gap-2 mb-2">
                            {getCategoryIcon(category)}
                            <h4 className="text-sm font-semibold text-[rgb(var(--color-text-primary))] uppercase">
                              {category}
                            </h4>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-6">
                            {permissions.map(perm => (
                              <div
                                key={perm.id}
                                className="flex items-center gap-2 p-2 bg-[rgb(var(--color-surface))] rounded-lg"
                              >
                                <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                                <div>
                                  <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                                    {perm.name}
                                  </p>
                                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                    {perm.description}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed Footer with Action Buttons */}
              <div className="p-6 pt-4 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowRoleDetails(false);
                      handleEditRole(selectedRole);
                    }}
                    className="flex-1 px-4 py-3 bg-[#C8102E] text-white rounded-lg font-medium hover:bg-[#9B0020] transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Role
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                    onClick={() => {
                      alert('Role duplicated! (This is a demo)');
                    }}
                  >
                    <Copy className="w-4 h-4" />
                    Duplicate
                  </motion.button>
                  {!selectedRole.isSystem && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete the role "${selectedRole.name}"? This action cannot be undone.`)) {
                          alert('Role deleted! (This is a demo)');
                          setShowRoleDetails(false);
                        }
                      }}
                      className="px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Create/Edit Role Modal */}
      <AnimatePresence>
        {showCreateRole && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => {
                setShowCreateRole(false);
                setEditingRole(null);
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div 
                className="w-full max-w-3xl max-h-[85vh] glossy-card rounded-xl pointer-events-auto flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Fixed Header */}
                <div className="flex items-center justify-between p-6 pb-4 border-b border-[rgb(var(--color-border))]">
                  <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">
                    {editingRole ? 'Edit Role' : 'Create New Role'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowCreateRole(false);
                      setEditingRole(null);
                    }}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto flex-1 p-6">
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Role Name
                      </label>
                      <input
                        type="text"
                        value={newRoleName}
                        onChange={(e) => setNewRoleName(e.target.value)}
                        placeholder="Enter role name..."
                        className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                        Description
                      </label>
                      <textarea
                        value={newRoleDescription}
                        onChange={(e) => setNewRoleDescription(e.target.value)}
                        placeholder="Enter role description..."
                        rows={3}
                        className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] resize-none"
                      />
                    </div>
                  </div>

                  {/* Permissions */}
                  <div>
                    <h3 className="text-lg font-semibold text-[rgb(var(--color-text-primary))] mb-4">
                      Assign Permissions
                    </h3>
                    <div className="space-y-4">
                      {Object.entries(
                        allPermissions.reduce((acc, perm) => {
                          if (!acc[perm.category]) acc[perm.category] = [];
                          acc[perm.category].push(perm);
                          return acc;
                        }, {} as Record<string, Permission[]>)
                      ).map(([category, permissions]) => (
                        <div key={category} className="p-4 bg-[rgb(var(--color-surface))] rounded-lg">
                          <div className="flex items-center gap-2 mb-3">
                            {getCategoryIconLarge(category)}
                            <h4 className="text-sm font-semibold text-[rgb(var(--color-text-primary))] uppercase">
                              {category}
                            </h4>
                          </div>
                          <div className="space-y-2">
                            {permissions.map(perm => (
                              <label
                                key={perm.id}
                                className="flex items-start gap-3 p-3 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] cursor-pointer transition-colors"
                              >
                                <input
                                  type="checkbox"
                                  checked={selectedPermissions.includes(perm.id)}
                                  onChange={() => handleTogglePermission(perm.id)}
                                  className="mt-1 w-4 h-4 text-[rgb(var(--color-primary))] rounded focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">
                                    {perm.name}
                                  </p>
                                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                                    {perm.description}
                                  </p>
                                </div>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fixed Footer with Action Buttons */}
              <div className="p-6 pt-4 border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowCreateRole(false);
                      setEditingRole(null);
                    }}
                    className="flex-1 px-4 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      alert(`Role ${editingRole ? 'updated' : 'created'} successfully! (This is a demo)`);
                      setShowCreateRole(false);
                      setEditingRole(null);
                    }}
                    className="flex-1 px-4 py-3 bg-[rgb(var(--color-primary))] text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {editingRole ? 'Update Role' : 'Create Role'}
                  </motion.button>
                  {editingRole && !editingRole.isSystem && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete the role "${editingRole.name}"? This action cannot be undone.`)) {
                          alert('Role deleted! (This is a demo)');
                          setShowCreateRole(false);
                          setEditingRole(null);
                        }
                      }}
                      className="px-4 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}