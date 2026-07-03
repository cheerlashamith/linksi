import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Building2, 
  MapPin, 
  Briefcase, 
  GraduationCap,
  Mail,
  Phone,
  Linkedin,
  Calendar,
  Search,
  Filter,
  Download,
  Plus,
  TrendingUp,
  Award,
  Globe,
  ExternalLink,
  Star,
  Clock
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface Alumni {
  id: string;
  name: string;
  avatar: string;
  rollNumber: string;
  batch: string;
  department: string;
  degree: string;
  company: string;
  companyLogo: string;
  position: string;
  location: string;
  joiningDate: string;
  email: string;
  phone: string;
  linkedin: string;
  currentPackage: string;
  yearsOfExperience: number;
  skills: string[];
  industry: string;
}

// Mock Alumni Data
const alumniData: Alumni[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    rollNumber: 'CS2019045',
    batch: '2019-2023',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100',
    position: 'Senior Software Engineer',
    location: 'Bangalore, India',
    joiningDate: '2023-07-15',
    email: 'rajesh.kumar@google.com',
    phone: '+91 98765 43210',
    linkedin: 'linkedin.com/in/rajeshkumar',
    currentPackage: '$145K',
    yearsOfExperience: 2,
    skills: ['React', 'Node.js', 'Python', 'AWS'],
    industry: 'Technology'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    rollNumber: 'CS2018032',
    batch: '2018-2022',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100',
    position: 'Product Manager',
    location: 'Hyderabad, India',
    joiningDate: '2022-08-01',
    email: 'priya.sharma@microsoft.com',
    phone: '+91 98765 43211',
    linkedin: 'linkedin.com/in/priyasharma',
    currentPackage: '$132K',
    yearsOfExperience: 3,
    skills: ['Product Management', 'Analytics', 'Azure'],
    industry: 'Technology'
  },
  {
    id: '3',
    name: 'Arjun Patel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    rollNumber: 'CS2020078',
    batch: '2020-2024',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100',
    position: 'Data Scientist',
    location: 'Mumbai, India',
    joiningDate: '2024-07-10',
    email: 'arjun.patel@amazon.com',
    phone: '+91 98765 43212',
    linkedin: 'linkedin.com/in/arjunpatel',
    currentPackage: '$138K',
    yearsOfExperience: 1,
    skills: ['Machine Learning', 'Python', 'SQL', 'TensorFlow'],
    industry: 'E-commerce & Cloud'
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150',
    rollNumber: 'CS2019056',
    batch: '2019-2023',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Meta',
    companyLogo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100',
    position: 'Frontend Engineer',
    location: 'Pune, India',
    joiningDate: '2023-09-01',
    email: 'sneha.reddy@meta.com',
    phone: '+91 98765 43213',
    linkedin: 'linkedin.com/in/snehareddy',
    currentPackage: '$128K',
    yearsOfExperience: 2,
    skills: ['React', 'TypeScript', 'GraphQL', 'CSS'],
    industry: 'Social Media'
  },
  {
    id: '5',
    name: 'Vikram Singh',
    avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150',
    rollNumber: 'CS2018021',
    batch: '2018-2022',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Apple',
    companyLogo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=100',
    position: 'iOS Developer',
    location: 'Bangalore, India',
    joiningDate: '2022-06-15',
    email: 'vikram.singh@apple.com',
    phone: '+91 98765 43214',
    linkedin: 'linkedin.com/in/vikramsingh',
    currentPackage: '$142K',
    yearsOfExperience: 3,
    skills: ['Swift', 'iOS', 'Objective-C', 'UIKit'],
    industry: 'Technology'
  },
  {
    id: '6',
    name: 'Ananya Iyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    rollNumber: 'CS2020091',
    batch: '2020-2024',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100',
    position: 'Software Engineer',
    location: 'Hyderabad, India',
    joiningDate: '2024-08-01',
    email: 'ananya.iyer@google.com',
    phone: '+91 98765 43215',
    linkedin: 'linkedin.com/in/ananyaiyer',
    currentPackage: '$125K',
    yearsOfExperience: 1,
    skills: ['Java', 'Kotlin', 'Spring Boot', 'Microservices'],
    industry: 'Technology'
  },
  {
    id: '7',
    name: 'Karthik Menon',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    rollNumber: 'CS2019067',
    batch: '2019-2023',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100',
    position: 'Cloud Solutions Architect',
    location: 'Bangalore, India',
    joiningDate: '2023-07-20',
    email: 'karthik.menon@microsoft.com',
    phone: '+91 98765 43216',
    linkedin: 'linkedin.com/in/karthikmenon',
    currentPackage: '$148K',
    yearsOfExperience: 2,
    skills: ['Azure', 'Cloud Architecture', 'DevOps', 'Kubernetes'],
    industry: 'Technology'
  },
  {
    id: '8',
    name: 'Divya Nair',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    rollNumber: 'CS2018044',
    batch: '2018-2022',
    department: 'Computer Science',
    degree: 'B.Tech',
    company: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100',
    position: 'Machine Learning Engineer',
    location: 'Chennai, India',
    joiningDate: '2022-09-01',
    email: 'divya.nair@amazon.com',
    phone: '+91 98765 43217',
    linkedin: 'linkedin.com/in/divyanair',
    currentPackage: '$152K',
    yearsOfExperience: 3,
    skills: ['PyTorch', 'Deep Learning', 'NLP', 'Computer Vision'],
    industry: 'E-commerce & Cloud'
  }
];

// Company Statistics
const companyStats = [
  { company: 'Google', count: 45, trend: '+8', logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100' },
  { company: 'Microsoft', count: 38, trend: '+6', logo: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=100' },
  { company: 'Amazon', count: 52, trend: '+10', logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=100' },
  { company: 'Meta', count: 28, trend: '+5', logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=100' },
  { company: 'Apple', count: 31, trend: '+7', logo: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=100' },
];

export const TPOAlumniManagement: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatch, setSelectedBatch] = useState<string>('all');
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);

  const filteredAlumni = alumniData.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alumni.position.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBatch = selectedBatch === 'all' || alumni.batch === selectedBatch;
    return matchesSearch && matchesBatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-0.5">
          Alumni Management
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))]">
          Track and manage alumni across companies and industries
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Total Alumni</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">1,000</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Registered in database</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-primary-light))]">
              <Users className="w-6 h-6 text-[rgb(var(--color-primary))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Companies</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{companyStats.length}</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Top recruiting companies</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-info-light))]">
              <Building2 className="w-6 h-6 text-[rgb(var(--color-info))]" />
            </div>
          </div>
        </Card>

        <Card className="glossy-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Recent Placements</p>
              <h3 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">36</h3>
              <p className="text-xs text-[rgb(var(--color-text-secondary))] mt-1">Last 6 months</p>
            </div>
            <div className="p-3 rounded-xl bg-[rgb(var(--color-warning-light))]">
              <TrendingUp className="w-6 h-6 text-[rgb(var(--color-warning))]" />
            </div>
          </div>
        </Card>
      </div>

      {/* Company Distribution */}
      <Card className="glossy-card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[rgb(var(--color-text-primary))]">Alumni Distribution by Company</h2>
          <Button size="sm" variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {companyStats.map((stat, index) => (
            <motion.div
              key={stat.company}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all cursor-pointer bg-[rgb(var(--color-surface))]"
            >
              <div className="flex items-center gap-3 mb-3">
                <img src={stat.logo} alt={stat.company} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[rgb(var(--color-text-primary))] text-sm truncate">{stat.company}</h3>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-[rgb(var(--color-primary))]">{stat.count}</p>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">alumni</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[rgb(var(--color-success))]">
                    <TrendingUp className="w-3 h-3" />
                    <span className="text-xs">{stat.trend}</span>
                  </div>
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))]">this year</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Search and Filters */}
      <Card className="glossy-card p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <div className="flex-1 w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
              <Input
                type="text"
                placeholder="Search alumni by name, company, or position..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto">
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="glossy-input px-3 py-2 text-sm rounded-md text-[rgb(var(--color-text-primary))] bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))]"
            >
              <option value="all">All Batches</option>
              <option value="2018-2022">2018-2022</option>
              <option value="2019-2023">2019-2023</option>
              <option value="2020-2024">2020-2024</option>
            </select>

            <Button size="sm" variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              Add Alumni
            </Button>
          </div>
        </div>

        {/* Alumni List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[rgb(var(--color-text-primary))]">
              {filteredAlumni.length} Alumni Found
            </h3>
          </div>

          {filteredAlumni.map((alumni, index) => (
            <motion.div
              key={alumni.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-xl border border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary))] transition-all bg-[rgb(var(--color-surface))] cursor-pointer"
              onClick={() => setSelectedAlumni(alumni)}
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                <img 
                  src={alumni.avatar} 
                  alt={alumni.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />

                {/* Alumni Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-[rgb(var(--color-text-primary))] mb-1">{alumni.name}</h3>
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        {alumni.rollNumber} • {alumni.batch} • {alumni.department}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[rgb(var(--color-primary))]">{alumni.currentPackage}</p>
                      <p className="text-xs text-[rgb(var(--color-text-tertiary))]">Current CTC</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-[rgb(var(--color-text-secondary))] mb-3">
                    <div className="flex items-center gap-2">
                      <img src={alumni.companyLogo} alt={alumni.company} className="w-6 h-6 rounded object-cover" />
                      <span className="font-semibold text-[rgb(var(--color-text-primary))]">{alumni.company}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{alumni.position}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{alumni.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{alumni.yearsOfExperience} years exp.</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {alumni.skills.slice(0, 4).map(skill => (
                      <span 
                        key={skill}
                        className="px-2 py-1 text-xs rounded-full bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))]"
                      >
                        {skill}
                      </span>
                    ))}
                    {alumni.skills.length > 4 && (
                      <span className="text-xs text-[rgb(var(--color-text-tertiary))]">
                        +{alumni.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-2">
                  <button className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                    <Mail className="w-4 h-4 text-[rgb(var(--color-text-secondary))]" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                    <Linkedin className="w-4 h-4 text-[rgb(var(--color-text-secondary))]" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors">
                    <ExternalLink className="w-4 h-4 text-[rgb(var(--color-text-secondary))]" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      {/* Alumni Detail Modal */}
      <AnimatePresence>
        {selectedAlumni && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setSelectedAlumni(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 px-4"
            >
              <Card className="glossy-card p-6 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <img 
                      src={selectedAlumni.avatar} 
                      alt={selectedAlumni.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div>
                      <h2 className="text-2xl font-bold text-[rgb(var(--color-text-primary))]">{selectedAlumni.name}</h2>
                      <p className="text-[rgb(var(--color-text-secondary))]">{selectedAlumni.position}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <img src={selectedAlumni.companyLogo} alt={selectedAlumni.company} className="w-5 h-5 rounded" />
                        <span className="text-sm font-semibold text-[rgb(var(--color-primary))]">{selectedAlumni.company}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedAlumni(null)}
                    className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Roll Number</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.rollNumber}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Batch</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.batch}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Department</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.department}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Degree</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.degree}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Location</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.location}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Current Package</p>
                    <p className="font-semibold text-[rgb(var(--color-primary))]">{selectedAlumni.currentPackage}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Joining Date</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">
                      {new Date(selectedAlumni.joiningDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-1">Experience</p>
                    <p className="font-semibold text-[rgb(var(--color-text-primary))]">{selectedAlumni.yearsOfExperience} years</p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-xs text-[rgb(var(--color-text-tertiary))] mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedAlumni.skills.map(skill => (
                      <span 
                        key={skill}
                        className="px-3 py-1 text-sm rounded-full bg-[rgb(var(--color-primary-light))] text-[rgb(var(--color-primary))]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="primary" className="flex-1">
                    <Mail className="w-4 h-4 mr-2" />
                    {selectedAlumni.email}
                  </Button>
                  <Button variant="secondary" className="flex-1">
                    <Linkedin className="w-4 h-4 mr-2" />
                    View LinkedIn
                  </Button>
                </div>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};