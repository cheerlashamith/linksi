import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Play, Check, Clock, Award, TrendingUp, Star, Target, Zap, ChevronRight, Lock, Download, Share2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { useAuth } from '../../contexts/AuthContext';

interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  modules: number;
  enrolled: number;
  rating: number;
  progress?: number;
  thumbnail: string;
  skills: string[];
  description: string;
  isEnrolled?: boolean;
  isCertified?: boolean;
}

export const SkillDevelopment: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [courses, setCourses] = useState<Course[]>([
    {
      id: '1',
      title: 'Full Stack Web Development Masterclass',
      instructor: 'Dr. Sarah Chen',
      category: 'Web Development',
      level: 'Intermediate',
      duration: '12 weeks',
      modules: 48,
      enrolled: 2340,
      rating: 4.8,
      progress: 65,
      thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      description: 'Master modern web development with hands-on projects and real-world applications.',
      isEnrolled: true,
      isCertified: false
    },
    {
      id: '2',
      title: 'Machine Learning & AI Fundamentals',
      instructor: 'Prof. Michael Rodriguez',
      category: 'Data Science',
      level: 'Advanced',
      duration: '16 weeks',
      modules: 64,
      enrolled: 1890,
      rating: 4.9,
      progress: 30,
      thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400',
      skills: ['Python', 'TensorFlow', 'Neural Networks', 'Deep Learning'],
      description: 'Dive deep into machine learning algorithms and build intelligent systems.',
      isEnrolled: true,
      isCertified: false
    },
    {
      id: '3',
      title: 'Cloud Architecture with AWS',
      instructor: 'Emily Watson',
      category: 'Cloud Computing',
      level: 'Intermediate',
      duration: '10 weeks',
      modules: 40,
      enrolled: 1560,
      rating: 4.7,
      thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
      skills: ['AWS', 'EC2', 'S3', 'Lambda'],
      description: 'Learn to design and deploy scalable cloud infrastructure on AWS.',
      isEnrolled: false,
      isCertified: false
    },
    {
      id: '4',
      title: 'Mobile App Development with React Native',
      instructor: 'David Kim',
      category: 'Mobile Development',
      level: 'Beginner',
      duration: '8 weeks',
      modules: 32,
      enrolled: 2100,
      rating: 4.6,
      thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
      skills: ['React Native', 'JavaScript', 'Mobile UI', 'APIs'],
      description: 'Build cross-platform mobile apps from scratch with React Native.',
      isEnrolled: false,
      isCertified: false
    },
    {
      id: '5',
      title: 'Cybersecurity Essentials',
      instructor: 'Lisa Anderson',
      category: 'Security',
      level: 'Intermediate',
      duration: '12 weeks',
      modules: 45,
      enrolled: 1340,
      rating: 4.8,
      thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400',
      skills: ['Network Security', 'Encryption', 'Penetration Testing', 'Ethical Hacking'],
      description: 'Protect systems and networks from cyber threats with industry-standard practices.',
      isEnrolled: true,
      isCertified: true
    },
    {
      id: '6',
      title: 'UI/UX Design Principles',
      instructor: 'Alexandra Turner',
      category: 'Design',
      level: 'Beginner',
      duration: '6 weeks',
      modules: 24,
      enrolled: 2890,
      rating: 4.9,
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
      skills: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
      description: 'Create beautiful and intuitive user experiences that delight users.',
      isEnrolled: false,
      isCertified: false
    }
  ]);

  const categories = ['all', 'Web Development', 'Data Science', 'Cloud Computing', 'Mobile Development', 'Security', 'Design'];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const enrolledCourses = courses.filter(c => c.isEnrolled);
  const completedCourses = courses.filter(c => c.isCertified);
  const averageProgress = enrolledCourses.reduce((acc, c) => acc + (c.progress || 0), 0) / enrolledCourses.length;

  const handleEnroll = (course: Course) => {
    setCourses(prev => prev.map(c => 
      c.id === course.id ? { ...c, isEnrolled: true, progress: 0 } : c
    ));
    setShowEnrollModal(false);
    // Simulate success toast
    setTimeout(() => alert(`Successfully enrolled in "${course.title}"!`), 100);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'Intermediate': return 'bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/20';
      case 'Advanced': return 'bg-[#C8102E]/10 text-[#C8102E] border-[#C8102E]/20';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 flex-wrap"
      >
        <div>
          <h1 className="mb-2">Skill Development</h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Enhance your skills with industry-leading courses and certifications
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Enrolled Courses', value: enrolledCourses.length, icon: BookOpen, color: 'primary', delay: 0 },
          { label: 'Completed', value: completedCourses.length, icon: Award, color: 'secondary', delay: 0.1 },
          { label: 'Avg Progress', value: `${Math.round(averageProgress)}%`, icon: TrendingUp, color: 'tertiary', delay: 0.2 },
          { label: 'Total Courses', value: courses.length, icon: Target, color: 'primary', delay: 0.3 }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: stat.delay }}
            whileHover={{ scale: 1.05, translateY: -5 }}
            className="bg-[rgb(var(--color-surface))] rounded-xl border border-[rgb(var(--color-border))] p-6 cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[rgb(var(--color-text-secondary))]">{stat.label}</span>
              <div className={`w-10 h-10 rounded-lg bg-[rgb(var(--color-${stat.color})/0.1)] flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 text-[rgb(var(--color-${stat.color}))]`} />
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: stat.delay + 0.2 }}
              className="text-3xl font-semibold"
            >
              {stat.value}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex gap-4 flex-wrap"
      >
        <div className="flex-1 min-w-[240px]">
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses or skills..."
            className="w-full"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={selectedCategory === category ? 'primary' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'All Courses' : category}
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* My Learning Section */}
      {enrolledCourses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="mb-4">Continue Learning</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.03, translateY: -8 }}
                className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden cursor-pointer group"
                onClick={() => setSelectedCourse(course)}
              >
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {course.isCertified && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-4 right-4 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center"
                    >
                      <Award className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white text-sm mb-2">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                      <span>•</span>
                      <span>{course.modules} modules</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="line-clamp-2 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                      {course.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                    by {course.instructor}
                  </p>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-[rgb(var(--color-text-secondary))]">Progress</span>
                      <span className="font-semibold">{course.progress}%</span>
                    </div>
                    <div className="h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${course.progress}%` }}
                        transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                        className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))]"
                      />
                    </div>
                  </div>

                  <Button variant="primary" className="w-full">
                    <Play className="w-4 h-4" />
                    Continue Learning
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* All Courses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <h2 className="mb-4">Explore Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + index * 0.05 }}
              whileHover={{ scale: 1.03, translateY: -8 }}
              className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] overflow-hidden cursor-pointer group"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge variant="primary" className={`${getLevelColor(course.level)} border`}>
                    {course.level}
                  </Badge>
                </div>
              </div>

              <div className="p-6">
                <h3 className="mb-2 line-clamp-2 group-hover:text-[rgb(var(--color-primary))] transition-colors">
                  {course.title}
                </h3>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] mb-4">
                  by {course.instructor}
                </p>

                <div className="flex items-center gap-4 mb-4 text-sm text-[rgb(var(--color-text-tertiary))]">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="font-medium">{course.rating}</span>
                  </div>
                  <span>•</span>
                  <span>{course.enrolled.toLocaleString()} students</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {course.skills.slice(0, 3).map((skill, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + index * 0.05 + idx * 0.05 }}
                      className="px-2 py-1 rounded-lg text-xs bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-secondary))]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {course.isEnrolled ? (
                  <Button variant="secondary" className="w-full" disabled>
                    <Check className="w-4 h-4" />
                    Enrolled
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    className="w-full"
                    onClick={() => {
                      setSelectedCourse(course);
                      setShowEnrollModal(true);
                    }}
                  >
                    Enroll Now
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Enrollment Modal */}
      <AnimatePresence>
        {showEnrollModal && selectedCourse && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              onClick={() => setShowEnrollModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[rgb(var(--color-surface))] rounded-2xl border border-[rgb(var(--color-border))] p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <h2 className="mb-4">Enroll in Course</h2>
                <div className="space-y-6">
                  <div>
                    <img
                      src={selectedCourse.thumbnail}
                      alt={selectedCourse.title}
                      className="w-full h-64 object-cover rounded-xl mb-4"
                    />
                    <h3 className="mb-2">{selectedCourse.title}</h3>
                    <p className="text-[rgb(var(--color-text-secondary))] mb-4">
                      {selectedCourse.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[rgb(var(--color-border)/0.3)]">
                      <div className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Duration</div>
                      <div className="font-semibold">{selectedCourse.duration}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-[rgb(var(--color-border)/0.3)]">
                      <div className="text-sm text-[rgb(var(--color-text-tertiary))] mb-1">Modules</div>
                      <div className="font-semibold">{selectedCourse.modules}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">Skills You'll Learn</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-lg bg-[rgb(var(--color-primary)/0.1)] text-[rgb(var(--color-primary))]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-[rgb(var(--color-border))]">
                    <Button
                      variant="secondary"
                      className="flex-1"
                      onClick={() => setShowEnrollModal(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      className="flex-1"
                      onClick={() => handleEnroll(selectedCourse)}
                    >
                      Enroll Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};