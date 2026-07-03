import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, Lock, User, GraduationCap, Eye, EyeOff, 
  Briefcase, Code, Building2, FileText, Award, Calendar,
  Plus, X, ChevronRight, ChevronLeft
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useAuth, UserRole } from '../../contexts/AuthContext';
import { Badge } from '../ui/Badge';

interface SignupScreenProps {
  onSwitchToLogin: () => void;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({ onSwitchToLogin }) => {
  const { signup } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic info
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    
    // Student fields
    rollNumber: '',
    department: '',
    graduationYear: new Date().getFullYear() + 1,
    
    // Profile details
    phone: '',
    cgpa: '',
    
    // Skills
    skills: [] as string[],
    currentSkill: '',
    
    // Experience
    experience: [] as { title: string; company: string; duration: string }[],
    
    // Qualifications
    qualifications: [] as { degree: string; institution: string; year: number }[],
    
    // Interested companies
    interestedCompanies: [] as string[],
    currentCompany: '',
    
    // Career interests
    careerInterests: [] as string[],
    currentInterest: '',
    
    // Resume
    resumeText: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const roles = [
    { value: 'student' as UserRole, label: 'Student', icon: GraduationCap, color: 'rgb(var(--color-primary))' },
    { value: 'admin' as UserRole, label: 'Administrator', icon: User, color: 'rgb(var(--color-secondary))' }
  ];

  const handleChange = (field: string, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    if (formData.currentSkill.trim()) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, prev.currentSkill.trim()],
        currentSkill: ''
      }));
    }
  };

  const removeSkill = (index: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  const addCompany = () => {
    if (formData.currentCompany.trim()) {
      setFormData(prev => ({
        ...prev,
        interestedCompanies: [...prev.interestedCompanies, prev.currentCompany.trim()],
        currentCompany: ''
      }));
    }
  };

  const removeCompany = (index: number) => {
    setFormData(prev => ({
      ...prev,
      interestedCompanies: prev.interestedCompanies.filter((_, i) => i !== index)
    }));
  };

  const addInterest = () => {
    if (formData.currentInterest.trim()) {
      setFormData(prev => ({
        ...prev,
        careerInterests: [...prev.careerInterests, prev.currentInterest.trim()],
        currentInterest: ''
      }));
    }
  };

  const removeInterest = (index: number) => {
    setFormData(prev => ({
      ...prev,
      careerInterests: prev.careerInterests.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const success = await signup({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        role: selectedRole!,
        ...(selectedRole === 'student' && {
          rollNumber: formData.rollNumber,
          department: formData.department,
          graduationYear: formData.graduationYear,
          phone: formData.phone,
          cgpa: parseFloat(formData.cgpa) || 0,
          skills: formData.skills,
          experience: formData.experience,
          qualifications: formData.qualifications,
          interestedCompanies: formData.interestedCompanies,
          careerInterests: formData.careerInterests,
          resumeText: formData.resumeText
        })
      });

      if (!success) {
        setError('Email already exists. Please use a different email.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--color-background))] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[rgb(var(--color-primary)/0.1)] mb-4"
            >
              <GraduationCap className="w-8 h-8 text-[rgb(var(--color-primary))]" />
            </motion.div>
            <h1 className="mb-2">Create Account</h1>
            <p className="text-[rgb(var(--color-text-secondary))]">
              Choose your role to get started
            </p>
          </div>

          <div className="bg-[rgb(var(--color-surface))] rounded-2xl p-8 border border-[rgb(var(--color-border))]">
            <div className="space-y-3">
              {roles.map((role) => (
                <motion.button
                  key={role.value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedRole(role.value)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-[rgb(var(--color-border))] hover:border-[rgb(var(--color-primary)/0.3)] transition-all duration-200 bg-[rgb(var(--color-background))]"
                >
                  <div 
                    className="flex items-center justify-center w-12 h-12 rounded-xl"
                    style={{ backgroundColor: `${role.color}15` }}
                  >
                    <role.icon className="w-6 h-6" style={{ color: role.color }} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{role.label}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="mt-6 text-center text-sm">
            <span className="text-[rgb(var(--color-text-secondary))]">
              Already have an account?{' '}
            </span>
            <button
              onClick={onSwitchToLogin}
              className="text-[rgb(var(--color-primary))] hover:underline font-medium"
            >
              Sign in
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--color-background))] px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="bg-[rgb(var(--color-surface))] rounded-2xl p-8 border border-[rgb(var(--color-border))]">
          <button
            onClick={() => {
              setSelectedRole(null);
              setCurrentStep(1);
            }}
            className="mb-6 text-sm text-[rgb(var(--color-primary))] hover:underline"
          >
            ← Change Role
          </button>

          {/* Progress Steps - Only for students */}
          {selectedRole === 'student' && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                {[1, 2, 3].map((step) => (
                  <React.Fragment key={step}>
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                          currentStep >= step
                            ? 'bg-[rgb(var(--color-primary))] text-white'
                            : 'bg-[rgb(var(--color-border))] text-[rgb(var(--color-text-tertiary))]'
                        }`}
                      >
                        {step}
                      </div>
                      <span className="text-xs mt-2 text-[rgb(var(--color-text-secondary))]">
                        {step === 1 ? 'Basic Info' : step === 2 ? 'Skills & Profile' : 'Career Goals'}
                      </span>
                    </div>
                    {step < 3 && (
                      <div
                        className={`h-1 flex-1 mx-2 transition-all ${
                          currentStep > step
                            ? 'bg-[rgb(var(--color-primary))]'
                            : 'bg-[rgb(var(--color-border))]'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence mode="wait">
              {/* Step 1: Basic Information */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="mb-4">Basic Information</h3>

                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="John Doe"
                        className="pl-12"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="your.email@example.com"
                        className="pl-12"
                        required
                      />
                    </div>
                  </div>

                  {selectedRole === 'student' && (
                    <>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Roll Number *</label>
                          <Input
                            type="text"
                            value={formData.rollNumber}
                            onChange={(e) => handleChange('rollNumber', e.target.value)}
                            placeholder="CS2021001"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Phone Number</label>
                          <Input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="+1 234 567 8900"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Department *</label>
                          <select
                            value={formData.department}
                            onChange={(e) => handleChange('department', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]"
                            required
                          >
                            <option value="">Select Department</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Information Technology">Information Technology</option>
                            <option value="Electronics">Electronics</option>
                            <option value="Mechanical">Mechanical</option>
                            <option value="Civil">Civil</option>
                            <option value="Electrical">Electrical</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">CGPA</label>
                          <Input
                            type="number"
                            step="0.01"
                            value={formData.cgpa}
                            onChange={(e) => handleChange('cgpa', e.target.value)}
                            placeholder="8.5"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <label className="block text-sm font-medium mb-2">Password *</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[rgb(var(--color-text-tertiary))]" />
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        placeholder="Min. 6 characters"
                        className="pl-12 pr-12"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--color-text-tertiary))]"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm Password *</label>
                    <Input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      placeholder="Re-enter password"
                      required
                    />
                  </div>
                </motion.div>
              )}

              {/* Step 2: Skills & Profile */}
              {selectedRole === 'student' && currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="mb-4">Skills & Profile</h3>

                  {/* Skills */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Code className="inline w-4 h-4 mr-1" />
                      Technical Skills *
                    </label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        type="text"
                        value={formData.currentSkill}
                        onChange={(e) => handleChange('currentSkill', e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        placeholder="e.g., React, Python, SQL"
                      />
                      <Button type="button" onClick={addSkill} variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="flex items-center gap-1">
                          {skill}
                          <button type="button" onClick={() => removeSkill(index)}>
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Resume Summary */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <FileText className="inline w-4 h-4 mr-1" />
                      Resume Summary / Bio
                    </label>
                    <textarea
                      value={formData.resumeText}
                      onChange={(e) => handleChange('resumeText', e.target.value)}
                      placeholder="Brief overview of your experience, projects, and achievements..."
                      className="w-full px-4 py-3 rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-background))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))] min-h-[120px]"
                    />
                  </div>

                  {/* Qualifications */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Award className="inline w-4 h-4 mr-1" />
                      Qualifications / Education
                    </label>
                    <div className="bg-[rgb(var(--color-background))] p-4 rounded-xl border border-[rgb(var(--color-border))]">
                      <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                        Current: {formData.department} • Graduating {formData.graduationYear}
                      </p>
                      {formData.cgpa && (
                        <p className="text-sm text-[rgb(var(--color-text-secondary))] mt-1">
                          CGPA: {formData.cgpa}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Career Goals */}
              {selectedRole === 'student' && currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <h3 className="mb-4">Career Goals & Interests</h3>

                  {/* Interested Companies */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Building2 className="inline w-4 h-4 mr-1" />
                      Interested Companies *
                    </label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        type="text"
                        value={formData.currentCompany}
                        onChange={(e) => handleChange('currentCompany', e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCompany())}
                        placeholder="e.g., Google, Microsoft, Amazon"
                      />
                      <Button type="button" onClick={addCompany} variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.interestedCompanies.map((company, index) => (
                        <Badge key={index} variant="primary" className="flex items-center gap-1">
                          {company}
                          <button type="button" onClick={() => removeCompany(index)}>
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Career Interests */}
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Briefcase className="inline w-4 h-4 mr-1" />
                      Career Interests / Roles
                    </label>
                    <div className="flex gap-2 mb-2">
                      <Input
                        type="text"
                        value={formData.currentInterest}
                        onChange={(e) => handleChange('currentInterest', e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())}
                        placeholder="e.g., Full Stack Developer, Data Scientist"
                      />
                      <Button type="button" onClick={addInterest} variant="outline">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.careerInterests.map((interest, index) => (
                        <Badge key={index} variant="success" className="flex items-center gap-1">
                          {interest}
                          <button type="button" onClick={() => removeInterest(index)}>
                            <X className="w-3 h-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#C8102E]/10 border border-[#C8102E]/20 rounded-xl p-4">
                    <p className="text-sm text-[rgb(var(--color-text-secondary))]">
                      💡 <strong>Pro Tip:</strong> This information will help our AI match you with the most relevant job opportunities and provide personalized career guidance.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 text-sm"
              >
                {error}
              </motion.div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {selectedRole === 'student' && currentStep > 1 && (
                <Button type="button" variant="outline" onClick={prevStep} className="flex-1">
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}

              {selectedRole === 'student' && currentStep < 3 ? (
                <Button 
                  type="button" 
                  variant="primary" 
                  onClick={nextStep} 
                  className="flex-1"
                  disabled={
                    (currentStep === 1 && (!formData.name || !formData.email || !formData.rollNumber || !formData.department)) ||
                    (currentStep === 2 && formData.skills.length === 0)
                  }
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  disabled={loading || (selectedRole === 'student' && formData.interestedCompanies.length === 0)}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-6 text-center text-sm">
          <span className="text-[rgb(var(--color-text-secondary))]">
            Already have an account?{' '}
          </span>
          <button
            onClick={onSwitchToLogin}
            className="text-[rgb(var(--color-primary))] hover:underline font-medium"
          >
            Sign in
          </button>
        </div>
      </motion.div>
    </div>
  );
};