import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  const features = {
    completed: [
      'User Registration & Authentication',
      'Activity Tracking',
      'XP & Level System',
      'Battle System (Basic)',
      'User Profile',
      'Leaderboard',
      'JWT Authentication',
      'MongoDB Integration'
    ],
    inProgress: [
      'Real-time Battle Updates (Socket.io)',
      'Streak Calculation Logic',
      'Achievement System',
      'Social Features'
    ],
    planned: [
      'Team Battles',
      'Custom Challenges',
      'Badge System',
      'Activity Analytics Dashboard',
      'GitHub Integration',
      'Discord Integration',
      'Email Notifications',
      'Profile Customization',
      'Friend System',
      'Battle Replays',
      'Weekly/Monthly Challenges',
      'Skill Tree System'
    ]
  };

  const totalFeatures = features.completed.length + features.inProgress.length + features.planned.length;
  const completedCount = features.completed.length;
  const progressPercentage = Math.round((completedCount / totalFeatures) * 100);

  res.json({
    progress: `${progressPercentage}%`,
    progressValue: progressPercentage,
    status: 'In Development',
    version: '0.4.0',
    features,
    stats: {
      completed: completedCount,
      inProgress: features.inProgress.length,
      planned: features.planned.length,
      total: totalFeatures
    }
  });
});

export default router;
