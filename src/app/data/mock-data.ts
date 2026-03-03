export interface WorkoutProgram {
  slug: string;
  title: string;
  focus: string;
  duration: string;
  level: string;
  sessionsPerWeek: number;
  highlight: string;
  workouts: { day: string; title: string; blocks: string[] }[];
  metrics: { label: string; value: string }[];
}

export interface MealPrepPlan {
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  meals: { name: string; items: string[] }[];
}

export interface CalorieDay {
  date: string;
  target: number;
  consumed: number;
  meals: { name: string; calories: number; protein: number; carbs: number; fats: number }[];
}



















export interface CommunityPost {
  author: string;
  title: string;
  goal: string;
  progress: string;
  tags: string[];
  reactions: number;
}

export const workoutPrograms: WorkoutProgram[] = [
  {
    slug: 'daily-plan',
    title: 'Daily Workout Plan',
    focus: 'Balanced conditioning and core stability',
    duration: '45 minutes/day',
    level: 'All levels',
    sessionsPerWeek: 6,
    highlight: 'Short, repeatable circuits that keep you consistent.',
    workouts: [
      {
        day: 'Monday',
        title: 'Upper body push',
        blocks: ['Warm-up: 6 min mobility', 'Push-ups 4x12', 'DB shoulder press 4x10', 'Incline push-ups 3x15', 'Finisher: plank 3x60s']
      },
      {
        day: 'Tuesday',
        title: 'Lower body + core',
        blocks: ['Warm-up: hip openers', 'Goblet squats 4x12', 'Reverse lunges 3x12/leg', 'RDLs 3x12', 'Hollow holds 3x30s']
      },
      {
        day: 'Wednesday',
        title: 'Pull + posture',
        blocks: ['Band pull-aparts 3x20', 'Single-arm rows 4x12', 'Face pulls 3x15', 'Dead hangs 3x45s', 'Side planks 3x30s/side']
      },
      {
        day: 'Thursday',
        title: 'Conditioning',
        blocks: ['5 rounds: 45s on / 15s off', 'Row/Bike/Run', 'KB swings 15 reps', 'Burpees 10 reps', 'Walk 5 min cooldown']
      },
      {
        day: 'Friday',
        title: 'Strength touch-up',
        blocks: ['Warm-up: glute bridges', 'Front squats 4x8', 'Bench press 4x8', 'Pendlay rows 4x10', 'Carry: 3x40m suitcase']
      },
      {
        day: 'Saturday',
        title: 'Flush + mobility',
        blocks: ['Zone 2 cardio 30 min', '90/90 hip flows', 'T-spine openers', 'Bretzel stretch', 'Deep breathing 5 min']
      }
    ],
    metrics: [
      { label: 'Sessions / week', value: '6' },
      { label: 'Time', value: '45 min' },
      { label: 'Gear', value: 'DB + bands' }
    ]
  },
  {
    slug: 'lean-muscle',
    title: 'Lean Muscle',
    focus: 'Hypertrophy blocks with progressive overload',
    duration: '8-week block',
    level: 'Intermediate',
    sessionsPerWeek: 5,
    highlight: 'Push/Pull/Legs split with finishers to keep you athletic.',
    workouts: [
      { day: 'Day 1', title: 'Push', blocks: ['Bench press 4x8', 'DB incline 3x10', 'Dips 3xAMRAP', 'Lateral raises 4x15', 'Assault bike 5x20s'] },
      { day: 'Day 2', title: 'Pull', blocks: ['Weighted pull-ups 4x6', 'Bent rows 4x10', 'Chest-supported rows 3x12', 'Curls 3x12', 'Farmers carry 4x30m'] },
      { day: 'Day 3', title: 'Legs', blocks: ['Back squats 4x8', 'Bulgarian split squats 3x10/leg', 'Romanian deadlifts 3x12', 'Calf raises 4x20', 'Sled pushes 5x20m'] },
      { day: 'Day 4', title: 'Push', blocks: ['Close-grip bench 4x10', 'Arnold press 4x10', 'Diamond push-ups 3xAMRAP', 'Triceps rope 4x15', 'Row/Bike 12 min easy'] },
      { day: 'Day 5', title: 'Pull + posterior', blocks: ['Snatch grip RDL 4x8', 'Lat pulldown 4x12', 'Face pulls 4x15', 'Hammer curls 3x12', 'Hanging knees-to-elbows 3x12'] }
    ],
    metrics: [
      { label: 'Sessions / week', value: '5' },
      { label: 'Block length', value: '8 weeks' },
      { label: 'Goal', value: 'Muscle + athleticism' }
    ]
  },
  {
    slug: 'fat-loss',
    title: 'Fat Loss',
    focus: 'High-output conditioning with strength retention',
    duration: '6-week cut',
    level: 'All levels',
    sessionsPerWeek: 5,
    highlight: 'Intervals, carries, and tempo lifts to keep muscle while dropping fat.',
    workouts: [
      { day: 'Day 1', title: 'Strength + intervals', blocks: ['Trap bar deadlift 4x6', 'Tempo push-ups 4x12', 'Row 8x30s on/30s off', 'Carry: front rack 4x20m'] },
      { day: 'Day 2', title: 'Mixed conditioning', blocks: ['10 rounds: 40s work/20s rest', 'Ski/Bike/Row', 'KB swings 15', 'Sit-ups 15'] },
      { day: 'Day 3', title: 'Legs + aerobic', blocks: ['Front squat 4x8', 'Walking lunges 3x20', 'Step-ups 3x15', 'Zone 2 25 min'] },
      { day: 'Day 4', title: 'Upper pull', blocks: ['Pull-ups 4xAMRAP', 'Ring rows 4x12', 'Face pulls 4x15', 'Battle ropes 6x30s'] },
      { day: 'Day 5', title: 'Flush + walk', blocks: ['Long walk 45-60 min', 'Mobility 15 min', 'Breathing reset 5 min'] }
    ],
    metrics: [
      { label: 'Sessions / week', value: '5' },
      { label: 'Steps target', value: '8-12k' },
      { label: 'Intervals', value: '2x/week' }
    ]
  },
  {
    slug: '90-day-fat-loss',
    title: '90 Day Fat Loss',
    focus: 'Phased approach: primer → build → cut',
    duration: '90 days',
    level: 'All levels',
    sessionsPerWeek: 5,
    highlight: 'Periodized plan to avoid plateaus and keep energy high.',
    workouts: [
      { day: 'Phase 1', title: 'Primer (Weeks 1-3)', blocks: ['Movement quality + aerobic base', 'Circuit: squats, rows, carries', 'Zone 2: 30-40 min 3x/week'] },
      { day: 'Phase 2', title: 'Build (Weeks 4-8)', blocks: ['Hypertrophy 4x/week', '1 interval day', 'Steps: 9-11k', 'Protein: 1g/lb target'] },
      { day: 'Phase 3', title: 'Cut (Weeks 9-12)', blocks: ['Maintain strength 3x/week', 'Intervals 2x/week', 'Re-feed weekends as needed', 'Sleep 7.5h+'] }
    ],
    metrics: [
      { label: 'Sessions / week', value: '5' },
      { label: 'Calorie glide', value: '-250 to -450' },
      { label: 'Focus', value: 'Adherence > intensity' }
    ]
  }
];

export const mealPrepPlans: MealPrepPlan[] = [
  {
    title: 'Lean Muscle Prep',
    calories: 2400,
    protein: 190,
    carbs: 240,
    fats: 70,
    meals: [
      { name: 'Breakfast', items: ['Oats + whey + berries', '2 eggs, 2 whites', 'Cold brew'] },
      { name: 'Lunch', items: ['Citrus chicken bowl', 'Jasmine rice 1.5 cups', 'Roasted veg'] },
      { name: 'Snack', items: ['Greek yogurt + honey', 'Almonds 20g'] },
      { name: 'Dinner', items: ['Salmon 6oz', 'Potatoes 250g', 'Arugula salad'] }
    ]
  },
  {
    title: 'Fat Loss Reset',
    calories: 1850,
    protein: 170,
    carbs: 150,
    fats: 60,
    meals: [
      { name: 'Breakfast', items: ['Protein smoothie', 'Banana + chia'] },
      { name: 'Lunch', items: ['Turkey lettuce wraps', 'Fruit side'] },
      { name: 'Snack', items: ['Rice cakes + peanut butter', 'Jerky 30g'] },
      { name: 'Dinner', items: ['Lean beef 5oz', 'Cauliflower mash', 'Green beans'] }
    ]
  }
];

export const calorieDays: CalorieDay[] = [
  {
    date: 'Monday',
    target: 2100,
    consumed: 2050,
    meals: [
      { name: 'Breakfast', calories: 520, protein: 38, carbs: 55, fats: 16 },
      { name: 'Lunch', calories: 610, protein: 45, carbs: 65, fats: 18 },
      { name: 'Snack', calories: 220, protein: 18, carbs: 20, fats: 8 },
      { name: 'Dinner', calories: 700, protein: 55, carbs: 60, fats: 22 }
    ]
  },
  {
    date: 'Tuesday',
    target: 2100,
    consumed: 1980,
    meals: [
      { name: 'Breakfast', calories: 480, protein: 36, carbs: 48, fats: 15 },
      { name: 'Lunch', calories: 620, protein: 47, carbs: 64, fats: 19 },
      { name: 'Snack', calories: 190, protein: 16, carbs: 18, fats: 6 },
      { name: 'Dinner', calories: 690, protein: 54, carbs: 58, fats: 21 }
    ]
  }
];

export const communityPosts: CommunityPost[] = [
  {
    author: 'Mara P.',
    title: 'Finished Week 4 of Lean Muscle',
    goal: 'Add strength while staying lean',
    progress: '+20 lbs on squat, sleep dialed to 7.5h',
    tags: ['lean-muscle', 'sleep'],
    reactions: 61
  },
  {
    author: 'Evan L.',
    title: 'Dropped 6 lbs in 3 weeks',
    goal: 'Fat loss without losing lifts',
    progress: 'Kept bench strength, steps at 10k daily',
    tags: ['fat-loss', 'nutrition'],
    reactions: 38
  },
  {
    author: 'Priya S.',
    title: '90 Day challenge check-in',
    goal: 'Consistency > intensity',
    progress: 'Down 2" at waist, energy improved',
    tags: ['90-day', 'community'],
    reactions: 52
  }
];

export const programMap = workoutPrograms.reduce<Record<string, WorkoutProgram>>((map, program) => {
  map[program.slug] = program;
  return map;
}, {});
