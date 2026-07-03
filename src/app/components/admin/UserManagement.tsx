import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  Search,
  Filter,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Lock,
  Unlock,
  Download,
  Upload,
  Mail,
  Phone,
  Calendar,
  Building2,
  GraduationCap,
  Briefcase,
  Shield,
  CheckCircle,
  XCircle,
  AlertCircle,
  Eye,
  UserX,
  UserCheck,
  RefreshCw,
  FileText,
  TrendingUp,
  Activity,
  X,
  Save
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'student' | 'company' | 'tpo' | 'admin';
  status: 'active' | 'inactive' | 'suspended';
  department?: string;
  company?: string;
  joinedDate: string;
  lastActive: string;
  totalApplications?: number;
  placementStatus?: string;
  avatar?: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@university.edu',
    phone: '+91 98765 43210',
    role: 'student',
    status: 'active',
    department: 'Computer Science',
    joinedDate: '2024-01-15',
    lastActive: '2 hours ago',
    totalApplications: 12,
    placementStatus: 'Placed'
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya.patel@university.edu',
    phone: '+91 98765 43211',
    role: 'student',
    status: 'active',
    department: 'Electronics',
    joinedDate: '2024-01-20',
    lastActive: '5 hours ago',
    totalApplications: 8,
    placementStatus: 'Searching'
  },
  {
    id: '3',
    name: 'Tech Corp India',
    email: 'hr@techcorp.com',
    phone: '+91 22 1234 5678',
    role: 'company',
    status: 'active',
    company: 'Tech Corp India',
    joinedDate: '2023-12-01',
    lastActive: '1 day ago'
  },
  {
    id: '4',
    name: 'Dr. Amit Kumar',
    email: 'amit.kumar@university.edu',
    phone: '+91 98765 43212',
    role: 'tpo',
    status: 'active',
    department: 'Placement Cell',
    joinedDate: '2023-08-15',
    lastActive: '30 minutes ago'
  },
  {
    id: '5',
    name: 'Sarah Johnson',
    email: 'sarah.j@university.edu',
    phone: '+91 98765 43213',
    role: 'student',
    status: 'suspended',
    department: 'Mechanical',
    joinedDate: '2024-02-10',
    lastActive: '1 week ago',
    totalApplications: 3,
    placementStatus: 'Not Placed'
  },
  {
    id: '6',
    name: 'Google India',
    email: 'recruitment@google.com',
    phone: '+91 80 4321 8765',
    role: 'company',
    status: 'active',
    company: 'Google India',
    joinedDate: '2023-09-20',
    lastActive: '3 hours ago'
  },
  {
    id: '7',
    name: 'Neha Reddy',
    email: 'neha.reddy@university.edu',
    phone: '+91 98765 43214',
    role: 'student',
    status: 'inactive',
    department: 'Civil Engineering',
    joinedDate: '2023-12-15',
    lastActive: '2 months ago',
    totalApplications: 0,
    placementStatus: 'Not Started'
  },
  {
    id: '8',
    name: 'Admin User',
    email: 'admin@university.edu',
    phone: '+91 11 2345 6789',
    role: 'admin',
    status: 'active',
    department: 'Administration',
    joinedDate: '2023-01-01',
    lastActive: 'Just now'
  }
];

export function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'student' as 'student' | 'company' | 'tpo' | 'admin',
    department: '',
    company: ''
  });

  const roleColors = {
    student: 'blue',
    company: 'purple',
    tpo: 'green',
    admin: 'red'
  };

  const statusColors = {
    active: 'green',
    inactive: 'gray',
    suspended: 'red'
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    students: users.filter(u => u.role === 'student').length,
    companies: users.filter(u => u.role === 'company').length,
    tpos: users.filter(u => u.role === 'tpo').length,
    admins: users.filter(u => u.role === 'admin').length
  };

  // Handle modal visibility and body scroll lock
  useEffect(() => {
    if (showAddUser || showUserDetails) {
      // Lock body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Unlock body scroll
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showAddUser, showUserDetails]);

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      role: 'student',
      department: '',
      company: ''
    });
    setEditingUser(null);
  };

  const handleAddUser = () => {
    resetForm();
    setShowAddUser(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      department: user.department || '',
      company: user.company || ''
    });
    setShowUserDetails(false);
    setShowAddUser(true);
  };

  const handleSaveUser = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingUser) {
      // Update existing user
      setUsers(users.map(u => 
        u.id === editingUser.id 
          ? {
              ...u,
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              role: formData.role,
              department: formData.department || undefined,
              company: formData.company || undefined
            }
          : u
      ));
      toast.success(`User "${formData.name}" updated successfully!`);
    } else {
      // Add new user
      const newUser: User = {
        id: String(Date.now()),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        status: 'active',
        department: formData.department || undefined,
        company: formData.company || undefined,
        joinedDate: new Date().toISOString().split('T')[0],
        lastActive: 'Just now',
        totalApplications: 0,
        placementStatus: 'Not Started'
      };
      setUsers([...users, newUser]);
      toast.success(`User "${formData.name}" added successfully!`);
    }

    setShowAddUser(false);
    resetForm();
  };

  const handleDeleteUser = (user: User) => {
    if (confirm(`Are you sure you want to delete "${user.name}"? This action cannot be undone.`)) {
      setUsers(users.filter(u => u.id !== user.id));
      toast.success(`User "${user.name}" deleted successfully!`);
      setShowUserDetails(false);
    }
  };

  const handleToggleStatus = (user: User) => {
    const newStatus = user.status === 'active' ? 'suspended' : 'active';
    setUsers(users.map(u => 
      u.id === user.id ? { ...u, status: newStatus } : u
    ));
    toast.success(`User "${user.name}" ${newStatus === 'active' ? 'activated' : 'suspended'} successfully!`);
    
    // Update selected user if details modal is open
    if (selectedUser && selectedUser.id === user.id) {
      setSelectedUser({ ...selectedUser, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--color-text-primary))] mb-1">User Management</h1>
          <p className="text-sm text-[rgb(var(--color-text-tertiary))]">
            Manage all platform users, roles, and permissions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glossy-button px-4 py-2 rounded-lg text-sm font-medium text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Import
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="glossy-button px-4 py-2 rounded-lg text-sm font-medium text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </motion.button>
          <motion.button
            onClick={handleAddUser}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-[rgb(var(--color-primary))] text-white hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add User
          </motion.button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-5 h-5 text-[#C8102E]" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Total</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.total}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">All Users</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Active</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.active}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Online Users</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <GraduationCap className="w-5 h-5 text-[#C8102E]" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Students</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.students}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Enrolled</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Building2 className="w-5 h-5 text-[#C8102E]" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Companies</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.companies}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Registered</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Briefcase className="w-5 h-5 text-green-600" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">TPOs</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.tpos}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">Officers</p>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="glossy-card p-4 rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-5 h-5 text-red-600" />
            <span className="text-xs text-[rgb(var(--color-text-tertiary))]">Admins</span>
          </div>
          <p className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{stats.admins}</p>
          <p className="text-xs text-[rgb(var(--color-text-tertiary))] mt-1">System</p>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <div className="glossy-card p-4 rounded-xl">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
            />
          </div>

          {/* Role Filter */}
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="company">Companies</option>
            <option value="tpo">TPOs</option>
            <option value="admin">Admins</option>
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>

          {/* Advanced Filters */}
          <motion.button
            onClick={() => setShowFilters(!showFilters)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            Filters
          </motion.button>
        </div>

        {/* Advanced Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-4 pt-4 border-t border-[rgb(var(--color-border))] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Department
                  </label>
                  <select className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]">
                    <option>All Departments</option>
                    <option>Computer Science</option>
                    <option>Electronics</option>
                    <option>Mechanical</option>
                    <option>Civil Engineering</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Joined Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Last Active
                  </label>
                  <select className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]">
                    <option>Any time</option>
                    <option>Last 24 hours</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Users Table */}
      <div className="glossy-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[rgb(var(--color-border-subtle))]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  Last Active
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[rgb(var(--color-text-secondary))] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgb(var(--color-border))]">
              {filteredUsers.map((user, index) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white font-bold flex-shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[rgb(var(--color-text-primary))] truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))] truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-${roleColors[user.role]}-500/10 text-${roleColors[user.role]}-600`}>
                      {user.role === 'student' && <GraduationCap className="w-3 h-3" />}
                      {user.role === 'company' && <Building2 className="w-3 h-3" />}
                      {user.role === 'tpo' && <Briefcase className="w-3 h-3" />}
                      {user.role === 'admin' && <Shield className="w-3 h-3" />}
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-${statusColors[user.status]}-500/10 text-${statusColors[user.status]}-600`}>
                      {user.status === 'active' && <CheckCircle className="w-3 h-3" />}
                      {user.status === 'inactive' && <XCircle className="w-3 h-3" />}
                      {user.status === 'suspended' && <AlertCircle className="w-3 h-3" />}
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-secondary))]">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[rgb(var(--color-text-secondary))]">
                        <Phone className="w-3 h-3" />
                        {user.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[rgb(var(--color-text-secondary))]">
                    {user.lastActive}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setSelectedUser(user);
                          setShowUserDetails(true);
                        }}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-[rgb(var(--color-text-secondary))] hover:text-[#C8102E]"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleEditUser(user)}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-[rgb(var(--color-text-secondary))] hover:text-green-600"
                        title="Edit User"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleToggleStatus(user)}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-[rgb(var(--color-text-secondary))] hover:text-yellow-600"
                        title={user.status === 'active' ? 'Suspend User' : 'Activate User'}
                      >
                        {user.status === 'active' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDeleteUser(user)}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors text-[rgb(var(--color-text-secondary))] hover:text-red-600"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-[rgb(var(--color-border))] flex items-center justify-between">
          <p className="text-sm text-[rgb(var(--color-text-secondary))]">
            Showing {filteredUsers.length} of {users.length} users
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded-lg border border-[rgb(var(--color-border))] text-sm text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
              Previous
            </button>
            <button className="px-3 py-1 rounded-lg bg-[rgb(var(--color-primary))] text-white text-sm">
              1
            </button>
            <button className="px-3 py-1 rounded-lg border border-[rgb(var(--color-border))] text-sm text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
              2
            </button>
            <button className="px-3 py-1 rounded-lg border border-[rgb(var(--color-border))] text-sm text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      <AnimatePresence>
        {showUserDetails && selectedUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowUserDetails(false)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glossy-card rounded-xl p-6 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">User Details</h2>
                <button
                  onClick={() => setShowUserDetails(false)}
                  className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Profile Header */}
                <div className="flex items-center gap-4 p-4 bg-[rgb(var(--color-border-subtle))] rounded-xl">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C8102E] to-[#9B0020] flex items-center justify-center text-white text-2xl font-bold">
                    {selectedUser.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">{selectedUser.name}</h3>
                    <p className="text-sm text-[rgb(var(--color-text-tertiary))]">{selectedUser.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-${roleColors[selectedUser.role]}-500/10 text-${roleColors[selectedUser.role]}-600`}>
                        {selectedUser.role.toUpperCase()}
                      </span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-${statusColors[selectedUser.status]}-500/10 text-${statusColors[selectedUser.status]}-600`}>
                        {selectedUser.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[rgb(var(--color-surface))] rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Phone className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Phone</p>
                    </div>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{selectedUser.phone}</p>
                  </div>
                  <div className="p-4 bg-[rgb(var(--color-surface))] rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Joined Date</p>
                    </div>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{selectedUser.joinedDate}</p>
                  </div>
                  {selectedUser.department && (
                    <div className="p-4 bg-[rgb(var(--color-surface))] rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <GraduationCap className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                        <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Department</p>
                      </div>
                      <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{selectedUser.department}</p>
                    </div>
                  )}
                  <div className="p-4 bg-[rgb(var(--color-surface))] rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Last Active</p>
                    </div>
                    <p className="text-sm font-medium text-[rgb(var(--color-text-primary))]">{selectedUser.lastActive}</p>
                  </div>
                </div>

                {/* Student Specific Info */}
                {selectedUser.role === 'student' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-[#C8102E]/10 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-[#C8102E]" />
                        <p className="text-xs text-[#C8102E]">Applications</p>
                      </div>
                      <p className="text-2xl font-bold text-[#C8102E]">{selectedUser.totalApplications}</p>
                    </div>
                    <div className="p-4 bg-green-500/10 rounded-xl">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        <p className="text-xs text-green-600">Status</p>
                      </div>
                      <p className="text-sm font-bold text-green-600">{selectedUser.placementStatus}</p>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-[rgb(var(--color-border))]">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleEditUser(selectedUser)}
                    className="flex-1 px-4 py-2 bg-[#C8102E] text-white rounded-lg font-medium hover:bg-[#9B0020] transition-colors"
                  >
                    Edit User
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleToggleStatus(selectedUser)}
                    className="flex-1 px-4 py-2 bg-yellow-600 text-white rounded-lg font-medium hover:bg-yellow-700 transition-colors"
                  >
                    {selectedUser.status === 'active' ? 'Suspend' : 'Activate'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDeleteUser(selectedUser)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
          </>
        )}
      </AnimatePresence>

      {/* Add/Edit User Modal */}
      <AnimatePresence>
        {showAddUser && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => {
                setShowAddUser(false);
                resetForm();
              }}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glossy-card rounded-xl p-6 pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-[rgb(var(--color-text-primary))]">
                  {editingUser ? 'Edit User' : 'Add New User'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddUser(false);
                    resetForm();
                  }}
                  className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name..."
                    className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter email address..."
                    className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Enter phone number..."
                    className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                  >
                    <option value="student">Student</option>
                    <option value="company">Company</option>
                    <option value="tpo">TPO Officer</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                {/* Department (for students/TPOs) */}
                {(formData.role === 'student' || formData.role === 'tpo') && (
                  <div>
                    <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                      Department
                    </label>
                    <input
                      type="text"
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      placeholder="Enter department..."
                      className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    />
                  </div>
                )}

                {/* Company Name (for companies) */}
                {formData.role === 'company' && (
                  <div>
                    <label className="block text-sm font-medium text-[rgb(var(--color-text-secondary))] mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Enter company name..."
                      className="w-full px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-lg text-[rgb(var(--color-text-primary))] placeholder:text-[rgb(var(--color-text-tertiary))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                    />
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-[rgb(var(--color-border))]">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowAddUser(false);
                      resetForm();
                    }}
                    className="flex-1 px-4 py-2 bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-primary))] rounded-lg font-medium hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSaveUser}
                    className="flex-1 px-4 py-2 bg-[rgb(var(--color-primary))] text-white rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {editingUser ? 'Update User' : 'Add User'}
                  </motion.button>
                </div>
              </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}