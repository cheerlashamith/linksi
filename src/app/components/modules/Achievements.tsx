import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Star, 
  Trophy, 
  Zap, 
  Target, 
  TrendingUp,
  Users,
  FileText,
  Briefcase,
  Calendar,
  CheckCircle,
  Lock,
  Flame,
  Crown
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useConfetti } from '../ui/Confetti';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  xp: number;
  unlocked: boolean;
  unlockedDate?: string;
  progress?: { current: number; total: number };
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'Profile Complete',
    description: 'Complete 100% of your profile',
    icon: CheckCircle,
    color: '#10b981',
    xp: 100,
    unlocked: true,
    unlockedDate: '2024-01-15',
    rarity: 'common'
  },
  {
    id: '2',
    title: 'First Application',
    description: 'Submit your first job application',
    icon: FileText,
    color: '#3b82f6',
    xp: 50,
    unlocked: true,
    unlockedDate: '2024-01-18',
    rarity: 'common'
  },
  {
    id: '3',
    title: 'Application Streak',
    description: 'Apply to 10 jobs in one week',
    icon: Flame,
    color: '#f59e0b',
    xp: 250,
    unlocked: true,
    unlockedDate: '2024-01-25',
    rarity: 'rare'
  },
  {
    id: '4',
    title: 'Interview Ready',
    description: 'Complete your first mock interview',
    icon: Users,
    color: '#8b5cf6',
    xp: 150,
    unlocked: true,
    unlockedDate: '2024-01-20',
    rarity: 'common'
  },
  {
    id: '5',
    title: 'Resume Master',
    description: 'Achieve 90+ ATS score on your resume',
    icon: Star,
    color: '#ec4899',
    xp: 300,
    unlocked: false,
    progress: { current: 84, total: 90 },
    rarity: 'epic'
  },
  {
    id: '6',
    title: 'Job Hunter',
    description: 'Apply to 25 different positions',
    icon: Target,
    color: '#06b6d4',
    xp: 400,
    unlocked: false,
    progress: { current: 12, total: 25 },
    rarity: 'epic'
  },
  {
    id: '7',
    title: 'Interview Champion',
    description: 'Complete 5 successful interviews',
    icon: Trophy,
    color: '#f59e0b',
    xp: 500,
    unlocked: false,
    progress: { current: 2, total: 5 },
    rarity: 'epic'
  },
  {
    id: '8',
    title: 'Placement Legend',
    description: 'Receive a job offer',
    icon: Crown,
    color: '#fbbf24',
    xp: 1000,
    unlocked: false,
    rarity: 'legendary'
  },
  {
    id: '9',
    title: 'Early Bird',
    description: 'Apply within 24 hours of job posting',
    icon: Calendar,
    color: '#10b981',
    xp: 75,
    unlocked: true,
    unlockedDate: '2024-01-22',
    rarity: 'common'
  },
  {
    id: '10',
    title: 'Network Builder',
    description: 'Connect with 10 alumni',
    icon: Users,
    color: '#3b82f6',
    xp: 200,
    unlocked: false,
    progress: { current: 4, total: 10 },
    rarity: 'rare'
  },
];

export const Achievements: React.FC = () => {
  const { trigger: triggerConfetti, Component: ConfettiComponent } = useConfetti();
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const totalXP = mockAchievements
    .filter(a => a.unlocked)
    .reduce((sum, a) => sum + a.xp, 0);

  const level = Math.floor(totalXP / 500) + 1;
  const xpForNextLevel = level * 500;
  const xpProgress = (totalXP / xpForNextLevel) * 100;

  const unlockedCount = mockAchievements.filter(a => a.unlocked).length;
  const totalCount = mockAchievements.length;

  const filteredAchievements = mockAchievements.filter(a => {
    if (filter === 'unlocked') return a.unlocked;
    if (filter === 'locked') return !a.unlocked;
    return true;
  });

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300';
      case 'rare': return 'bg-[#FDF2F4] dark:bg-[#C8102E]/20 text-[#C8102E] dark:text-[#C8102E]/80';
      case 'epic': return 'bg-[#FDF2F4] dark:bg-[#C8102E]/20 text-[#C8102E] dark:text-[#C8102E]/80';
      case 'legendary': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <ConfettiComponent />
      
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-black text-[rgb(var(--color-text-primary))] tracking-tight mb-2 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            Achievements
          </h1>
          <p className="text-[rgb(var(--color-text-secondary))]">
            Track your progress and unlock rewards
          </p>
        </div>
      </div>

      {/* Player Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Level Card */}
        <Card className="p-6 bg-gradient-to-br from-[#C8102E] to-[#9B0020] border-none text-white">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center mx-auto mb-3 bg-white/20">
              <span className="text-3xl font-black">{level}</span>
            </div>
            <p className="text-sm opacity-90 mb-2">Current Level</p>
            <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-500"
                style={{ width: `${xpProgress}%` }}
              />
            </div>
            <p className="text-xs opacity-75 mt-2">
              {totalXP} / {xpForNextLevel} XP
            </p>
          </div>
        </Card>

        {/* Total XP */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#FDF2F4] dark:bg-[#C8102E]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#C8102E]" />
            </div>
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide">
                Total XP
              </p>
              <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
                {totalXP.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        {/* Achievements Unlocked */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-green-950/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide">
                Unlocked
              </p>
              <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
                {unlockedCount}/{totalCount}
              </p>
            </div>
          </div>
          <div className="w-full h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500"
              style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
            />
          </div>
        </Card>

        {/* Rank */}
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-orange-50 dark:bg-orange-950/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-xs text-[rgb(var(--color-text-tertiary))] uppercase tracking-wide">
                Rank
              </p>
              <p className="text-2xl font-black text-[rgb(var(--color-text-primary))]">
                #42
              </p>
            </div>
          </div>
          <Badge variant="success" className="text-[10px] mt-2">
            Top 15%
          </Badge>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {['all', 'unlocked', 'locked'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
              filter === f
                ? 'bg-[rgb(var(--color-primary))] text-white'
                : 'bg-[rgb(var(--color-border-subtle))] text-[rgb(var(--color-text-secondary))] hover:bg-[rgb(var(--color-primary)/0.1)]'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAchievements.map((achievement) => {
          const Icon = achievement.icon;
          const isLocked = !achievement.unlocked;
          
          return (
            <motion.div
              key={achievement.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  isLocked 
                    ? 'opacity-60 grayscale' 
                    : 'hover:border-[rgb(var(--color-primary))]'
                }`}
                onClick={() => setSelectedAchievement(achievement)}
              >
                {/* Icon & Rarity */}
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center relative"
                    style={{ backgroundColor: `${achievement.color}20` }}
                  >
                    {isLocked ? (
                      <Lock className="w-8 h-8" style={{ color: achievement.color }} />
                    ) : (
                      <Icon className="w-8 h-8" style={{ color: achievement.color }} />
                    )}
                  </div>
                  <Badge 
                    className={`text-[9px] uppercase tracking-wide ${getRarityColor(achievement.rarity)}`}
                  >
                    {achievement.rarity}
                  </Badge>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-2">
                  {achievement.title}
                </h3>
                <p className="text-xs text-[rgb(var(--color-text-secondary))] mb-4 leading-relaxed">
                  {achievement.description}
                </p>

                {/* Progress or Unlock Date */}
                {achievement.progress && !achievement.unlocked ? (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-[rgb(var(--color-text-tertiary))]">Progress</span>
                      <span className="font-bold text-[rgb(var(--color-text-primary))]">
                        {achievement.progress.current}/{achievement.progress.total}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[rgb(var(--color-border))] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-secondary))] transition-all duration-500"
                        style={{ width: `${(achievement.progress.current / achievement.progress.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ) : achievement.unlocked && achievement.unlockedDate ? (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 text-xs text-green-600 dark:text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      <span>Unlocked {achievement.unlockedDate}</span>
                    </div>
                  </div>
                ) : null}

                {/* XP Reward */}
                <div className="flex items-center justify-between pt-4 border-t border-[rgb(var(--color-border))]">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-bold text-[rgb(var(--color-text-primary))]">
                      {achievement.xp} XP
                    </span>
                  </div>
                  {achievement.unlocked && (
                    <Badge variant="success" className="text-[9px]">
                      ✓ Completed
                    </Badge>
                  )}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Leaderboard Preview */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-black text-[rgb(var(--color-text-primary))] mb-1">
              Leaderboard
            </h3>
            <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
              Top performers this month
            </p>
          </div>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {[
            { name: 'Sarah Johnson', xp: 2450, level: 5, rank: 1 },
            { name: 'Michael Chen', xp: 2280, level: 5, rank: 2 },
            { name: 'You', xp: 1850, level: 4, rank: 3, highlight: true },
            { name: 'Emma Wilson', xp: 1720, level: 4, rank: 4 },
            { name: 'James Brown', xp: 1680, level: 4, rank: 5 },
          ].map((player) => (
            <div
              key={player.name}
              className={`flex items-center gap-4 p-3 rounded-lg ${
                player.highlight 
                  ? 'bg-[rgb(var(--color-primary)/0.1)] border border-[rgb(var(--color-primary))]' 
                  : 'bg-[rgb(var(--color-border-subtle))]'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                player.rank === 1 ? 'bg-yellow-500 text-white' :
                player.rank === 2 ? 'bg-gray-400 text-white' :
                player.rank === 3 ? 'bg-orange-600 text-white' :
                'bg-[rgb(var(--color-surface))] text-[rgb(var(--color-text-secondary))]'
              }`}>
                #{player.rank}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-[rgb(var(--color-text-primary))]">
                  {player.name}
                </p>
                <p className="text-xs text-[rgb(var(--color-text-tertiary))]">
                  Level {player.level} • {player.xp.toLocaleString()} XP
                </p>
              </div>
              {player.rank <= 3 && (
                <Trophy className={`w-5 h-5 ${
                  player.rank === 1 ? 'text-yellow-500' :
                  player.rank === 2 ? 'text-gray-400' :
                  'text-orange-600'
                }`} />
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};