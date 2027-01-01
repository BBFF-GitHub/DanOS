/** What a filter is set to when it isn't narrowing anything down */
export const ALL = 'All'

// type is where an exercise can be done: gym, home or both. difficulty goes from 1 to 3. videoSearch is what to look
// for on YouTube.
const EXERCISES = [
  // Chest
  {
    id: 1, name: 'Bench Press', group: 'Chest', muscles: ['Chest', 'Triceps', 'Front Delts'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'bench press form tutorial',
  },
  {
    id: 2, name: 'Incline Dumbbell Press', group: 'Chest', muscles: ['Upper Chest', 'Triceps'], type: 'gym',
    equipment: 'Dumbbells', difficulty: 2, videoSearch: 'incline dumbbell press tutorial',
  },
  {
    id: 3, name: 'Cable Fly', group: 'Chest', muscles: ['Chest', 'Front Delts'], type: 'gym',
    equipment: 'Cable machine', difficulty: 2, videoSearch: 'cable fly chest tutorial',
  },
  {
    id: 4, name: 'Dips', group: 'Chest', muscles: ['Lower Chest', 'Triceps'], type: 'both',
    equipment: 'Dip bars', difficulty: 2, videoSearch: 'chest dips form tutorial',
  },
  {
    id: 5, name: 'Push-Up', group: 'Chest', muscles: ['Chest', 'Triceps', 'Core'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'push up proper form tutorial',
  },
  {
    id: 6, name: 'Wide Push-Up', group: 'Chest', muscles: ['Outer Chest', 'Triceps'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'wide push up chest tutorial',
  },
  {
    id: 7, name: 'Decline Push-Up', group: 'Chest', muscles: ['Upper Chest', 'Shoulders'], type: 'home',
    equipment: 'Chair', difficulty: 2, videoSearch: 'decline push up tutorial',
  },
  {
    id: 8, name: 'Pec Deck Machine', group: 'Chest', muscles: ['Chest'], type: 'gym',
    equipment: 'Machine', difficulty: 1, videoSearch: 'pec deck machine tutorial',
  },

  // Back
  {
    id: 9, name: 'Pull-Up', group: 'Back', muscles: ['Lats', 'Biceps', 'Rhomboids'], type: 'both',
    equipment: 'Pull-up bar', difficulty: 3, videoSearch: 'pull up form tutorial beginners',
  },
  {
    id: 10, name: 'Bent-Over Row', group: 'Back', muscles: ['Lats', 'Rhomboids', 'Biceps'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'bent over barbell row form tutorial',
  },
  {
    id: 11, name: 'Lat Pulldown', group: 'Back', muscles: ['Lats', 'Biceps'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'lat pulldown form tutorial',
  },
  {
    id: 12, name: 'Seated Cable Row', group: 'Back', muscles: ['Mid Back', 'Lats', 'Biceps'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'seated cable row tutorial',
  },
  {
    id: 13, name: 'Single-Arm Dumbbell Row', group: 'Back', muscles: ['Lats', 'Rhomboids'], type: 'gym',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'single arm dumbbell row tutorial',
  },
  {
    id: 14, name: 'Deadlift', group: 'Back', muscles: ['Lower Back', 'Glutes', 'Hamstrings'], type: 'gym',
    equipment: 'Barbell', difficulty: 3, videoSearch: 'deadlift form tutorial beginners',
  },
  {
    id: 15, name: 'Superman Hold', group: 'Back', muscles: ['Lower Back', 'Glutes'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'superman exercise lower back',
  },
  {
    id: 16, name: 'Inverted Row', group: 'Back', muscles: ['Lats', 'Rhomboids', 'Biceps'], type: 'home',
    equipment: 'Table/bar', difficulty: 2, videoSearch: 'inverted row bodyweight tutorial',
  },

  // Shoulders
  {
    id: 17, name: 'Overhead Press', group: 'Shoulders', muscles: ['Delts', 'Triceps', 'Traps'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'overhead press form tutorial',
  },
  {
    id: 18, name: 'Dumbbell Lateral Raise', group: 'Shoulders', muscles: ['Side Delts'], type: 'both',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'lateral raise proper form tutorial',
  },
  {
    id: 19, name: 'Front Raise', group: 'Shoulders', muscles: ['Front Delts'], type: 'both',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'dumbbell front raise tutorial',
  },
  {
    id: 20, name: 'Face Pull', group: 'Shoulders', muscles: ['Rear Delts', 'Rotator Cuff'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'face pull cable rear delts tutorial',
  },
  {
    id: 21, name: 'Arnold Press', group: 'Shoulders', muscles: ['All Delts', 'Triceps'], type: 'gym',
    equipment: 'Dumbbells', difficulty: 2, videoSearch: 'arnold press tutorial',
  },
  {
    id: 22, name: 'Pike Push-Up', group: 'Shoulders', muscles: ['Front Delts', 'Triceps'], type: 'home',
    equipment: 'None', difficulty: 2, videoSearch: 'pike push up shoulder tutorial',
  },
  {
    id: 23, name: 'Wall Handstand Hold', group: 'Shoulders', muscles: ['All Delts', 'Core'], type: 'home',
    equipment: 'Wall', difficulty: 3, videoSearch: 'wall handstand hold tutorial',
  },

  // Biceps
  {
    id: 24, name: 'Barbell Curl', group: 'Biceps', muscles: ['Biceps', 'Brachialis'], type: 'gym',
    equipment: 'Barbell', difficulty: 1, videoSearch: 'barbell curl form tutorial',
  },
  {
    id: 25, name: 'Dumbbell Hammer Curl', group: 'Biceps', muscles: ['Biceps', 'Brachialis'], type: 'both',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'hammer curl tutorial',
  },
  {
    id: 26, name: 'Incline Dumbbell Curl', group: 'Biceps', muscles: ['Long Head Biceps'], type: 'gym',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'incline dumbbell curl tutorial',
  },
  {
    id: 27, name: 'Concentration Curl', group: 'Biceps', muscles: ['Biceps Peak'], type: 'gym',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'concentration curl tutorial',
  },
  {
    id: 28, name: 'Chin-Up', group: 'Biceps', muscles: ['Biceps', 'Lats'], type: 'both',
    equipment: 'Pull-up bar', difficulty: 2, videoSearch: 'chin up biceps tutorial',
  },
  {
    id: 29, name: 'Resistance Band Curl', group: 'Biceps', muscles: ['Biceps'], type: 'home',
    equipment: 'Resistance band', difficulty: 1, videoSearch: 'resistance band bicep curl tutorial',
  },

  // Triceps
  {
    id: 30, name: 'Tricep Pushdown', group: 'Triceps', muscles: ['All Tricep Heads'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'tricep pushdown cable tutorial',
  },
  {
    id: 31, name: 'Skull Crusher', group: 'Triceps', muscles: ['Long Head Triceps'], type: 'gym',
    equipment: 'Barbell/EZ bar', difficulty: 2, videoSearch: 'skull crusher tricep tutorial',
  },
  {
    id: 32, name: 'Overhead Tricep Ext.', group: 'Triceps', muscles: ['Long Head Triceps'], type: 'both',
    equipment: 'Dumbbells', difficulty: 1, videoSearch: 'overhead tricep extension dumbbell tutorial',
  },
  {
    id: 33, name: 'Close-Grip Bench Press', group: 'Triceps', muscles: ['Triceps', 'Chest'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'close grip bench press triceps tutorial',
  },
  {
    id: 34, name: 'Tricep Dip', group: 'Triceps', muscles: ['Triceps', 'Chest'], type: 'both',
    equipment: 'Bench/bars', difficulty: 2, videoSearch: 'tricep dip tutorial',
  },
  {
    id: 35, name: 'Diamond Push-Up', group: 'Triceps', muscles: ['Triceps', 'Chest'], type: 'home',
    equipment: 'None', difficulty: 2, videoSearch: 'diamond push up tricep tutorial',
  },

  // Legs
  {
    id: 36, name: 'Squat', group: 'Legs', muscles: ['Quads', 'Glutes', 'Hamstrings'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'squat form tutorial beginners',
  },
  {
    id: 37, name: 'Romanian Deadlift', group: 'Legs', muscles: ['Hamstrings', 'Glutes', 'Lower Back'], type: 'gym',
    equipment: 'Barbell', difficulty: 2, videoSearch: 'romanian deadlift tutorial',
  },
  {
    id: 38, name: 'Leg Press', group: 'Legs', muscles: ['Quads', 'Glutes'], type: 'gym',
    equipment: 'Machine', difficulty: 1, videoSearch: 'leg press machine tutorial',
  },
  {
    id: 39, name: 'Walking Lunge', group: 'Legs', muscles: ['Quads', 'Glutes', 'Hamstrings'], type: 'both',
    equipment: 'Optional dumbbells', difficulty: 2, videoSearch: 'walking lunge form tutorial',
  },
  {
    id: 40, name: 'Leg Curl (machine)', group: 'Legs', muscles: ['Hamstrings'], type: 'gym',
    equipment: 'Machine', difficulty: 1, videoSearch: 'leg curl machine hamstrings tutorial',
  },
  {
    id: 41, name: 'Calf Raise', group: 'Legs', muscles: ['Calves'], type: 'both',
    equipment: 'Optional weights', difficulty: 1, videoSearch: 'standing calf raise tutorial',
  },
  {
    id: 42, name: 'Goblet Squat', group: 'Legs', muscles: ['Quads', 'Glutes', 'Core'], type: 'both',
    equipment: 'Dumbbell/kettlebell', difficulty: 1, videoSearch: 'goblet squat tutorial',
  },
  {
    id: 43, name: 'Bulgarian Split Squat', group: 'Legs', muscles: ['Quads', 'Glutes'], type: 'both',
    equipment: 'Bench + optional dumbbells', difficulty: 3, videoSearch: 'bulgarian split squat tutorial',
  },
  {
    id: 44, name: 'Bodyweight Squat', group: 'Legs', muscles: ['Quads', 'Glutes', 'Hamstrings'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'bodyweight squat form tutorial',
  },
  {
    id: 45, name: 'Glute Bridge', group: 'Legs', muscles: ['Glutes', 'Hamstrings'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'glute bridge tutorial',
  },
  {
    id: 46, name: 'Wall Sit', group: 'Legs', muscles: ['Quads'], type: 'home',
    equipment: 'Wall', difficulty: 1, videoSearch: 'wall sit exercise tutorial',
  },
  {
    id: 47, name: 'Jump Squat', group: 'Legs', muscles: ['Quads', 'Glutes', 'Calves'], type: 'home',
    equipment: 'None', difficulty: 2, videoSearch: 'jump squat tutorial',
  },

  // Core
  {
    id: 48, name: 'Plank', group: 'Core', muscles: ['Core', 'Shoulders'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'perfect plank form tutorial',
  },
  {
    id: 49, name: 'Cable Crunch', group: 'Core', muscles: ['Upper Abs'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'cable crunch abs tutorial',
  },
  {
    id: 50, name: 'Hanging Leg Raise', group: 'Core', muscles: ['Lower Abs', 'Hip Flexors'], type: 'gym',
    equipment: 'Pull-up bar', difficulty: 2, videoSearch: 'hanging leg raise abs tutorial',
  },
  {
    id: 51, name: 'Russian Twist', group: 'Core', muscles: ['Obliques'], type: 'home',
    equipment: 'Optional weight', difficulty: 1, videoSearch: 'russian twist obliques tutorial',
  },
  {
    id: 52, name: 'Ab Wheel Rollout', group: 'Core', muscles: ['Core', 'Lats'], type: 'gym',
    equipment: 'Ab wheel', difficulty: 3, videoSearch: 'ab wheel rollout tutorial',
  },
  {
    id: 53, name: 'Mountain Climber', group: 'Core', muscles: ['Core', 'Shoulders', 'Hip Flexors'], type: 'home',
    equipment: 'None', difficulty: 2, videoSearch: 'mountain climber exercise tutorial',
  },
  {
    id: 54, name: 'Bicycle Crunch', group: 'Core', muscles: ['Obliques', 'Abs'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'bicycle crunch tutorial abs',
  },
  {
    id: 55, name: 'Dead Bug', group: 'Core', muscles: ['Core', 'Lower Back'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'dead bug exercise tutorial',
  },
  {
    id: 56, name: 'L-Sit Hold', group: 'Core', muscles: ['Core', 'Triceps', 'Lats'], type: 'both',
    equipment: 'Parallel bars or floor', difficulty: 3, videoSearch: 'l-sit tutorial beginners',
  },

  // Glutes
  {
    id: 57, name: 'Hip Thrust', group: 'Glutes', muscles: ['Glutes', 'Hamstrings'], type: 'gym',
    equipment: 'Barbell + bench', difficulty: 2, videoSearch: 'hip thrust barbell tutorial',
  },
  {
    id: 58, name: 'Cable Kickback', group: 'Glutes', muscles: ['Glutes'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'cable glute kickback tutorial',
  },
  {
    id: 59, name: 'Sumo Squat', group: 'Glutes', muscles: ['Glutes', 'Inner Thighs'], type: 'both',
    equipment: 'Optional dumbbell', difficulty: 1, videoSearch: 'sumo squat glutes tutorial',
  },
  {
    id: 60, name: 'Donkey Kick', group: 'Glutes', muscles: ['Glutes'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'donkey kick glutes tutorial',
  },
  {
    id: 61, name: 'Fire Hydrant', group: 'Glutes', muscles: ['Glutes', 'Hip Abductors'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'fire hydrant exercise tutorial',
  },

  // Cardio
  {
    id: 62, name: 'Burpee', group: 'Cardio', muscles: ['Full Body'], type: 'home',
    equipment: 'None', difficulty: 3, videoSearch: 'burpee exercise tutorial',
  },
  {
    id: 63, name: 'Battle Ropes', group: 'Cardio', muscles: ['Arms', 'Shoulders', 'Core'], type: 'gym',
    equipment: 'Battle ropes', difficulty: 2, videoSearch: 'battle ropes workout tutorial',
  },
  {
    id: 64, name: 'Box Jump', group: 'Cardio', muscles: ['Legs', 'Glutes'], type: 'gym',
    equipment: 'Box', difficulty: 2, videoSearch: 'box jump tutorial',
  },
  {
    id: 65, name: 'Jump Rope', group: 'Cardio', muscles: ['Calves', 'Cardio'], type: 'both',
    equipment: 'Jump rope', difficulty: 1, videoSearch: 'jump rope tutorial beginners',
  },
  {
    id: 66, name: 'High Knees', group: 'Cardio', muscles: ['Hip Flexors', 'Core', 'Cardio'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'high knees exercise tutorial',
  },
  {
    id: 67, name: 'Rowing Machine', group: 'Cardio', muscles: ['Back', 'Arms', 'Legs'], type: 'gym',
    equipment: 'Rowing machine', difficulty: 2, videoSearch: 'rowing machine technique tutorial',
  },

  // Neck
  {
    id: 68, name: 'Neck Flexion', group: 'Neck', muscles: ['Neck Flexors'], type: 'home',
    equipment: 'None / resistance band', difficulty: 1, videoSearch: 'neck flexion exercise tutorial',
  },
  {
    id: 69, name: 'Neck Extension', group: 'Neck', muscles: ['Neck Extensors', 'Traps'], type: 'home',
    equipment: 'None / resistance band', difficulty: 1, videoSearch: 'neck extension exercise tutorial',
  },
  {
    id: 70, name: 'Neck Lateral Flexion', group: 'Neck', muscles: ['Neck Lateral Flexors'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'neck lateral flexion exercise',
  },
  {
    id: 71, name: 'Neck Rotation', group: 'Neck', muscles: ['Neck Rotators', 'SCM'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'neck rotation stretch exercise',
  },
  {
    id: 72, name: 'Neck Resistance Press', group: 'Neck', muscles: ['All Neck Muscles'], type: 'home',
    equipment: 'Hand pressure', difficulty: 1, videoSearch: 'isometric neck exercise tutorial',
  },
  {
    id: 73, name: 'Neck Harness Pull', group: 'Neck', muscles: ['Neck Extensors', 'Traps'], type: 'gym',
    equipment: 'Neck harness', difficulty: 2, videoSearch: 'neck harness exercise tutorial',
  },
  {
    id: 74, name: 'Shrug', group: 'Neck', muscles: ['Traps', 'Neck'], type: 'both',
    equipment: 'Dumbbells / Barbell', difficulty: 1, videoSearch: 'dumbbell shrug trap neck tutorial',
  },

  // Chin
  {
    id: 75, name: 'Chin-Up (narrow grip)', group: 'Chin', muscles: ['Biceps', 'Lats', 'Lower Traps'], type: 'both',
    equipment: 'Pull-up bar', difficulty: 2, videoSearch: 'chin up narrow grip tutorial',
  },
  {
    id: 76, name: 'Chin Tuck', group: 'Chin', muscles: ['Deep Neck Flexors', 'Chin'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'chin tuck exercise neck posture',
  },
  {
    id: 77, name: 'Double Chin Exercise', group: 'Chin', muscles: ['Submental muscles', 'Jaw'], type: 'home',
    equipment: 'None', difficulty: 1, videoSearch: 'double chin exercise jaw workout',
  },
  {
    id: 78, name: 'Jaw Resistance Press', group: 'Chin', muscles: ['Jaw Muscles', 'Chin'], type: 'home',
    equipment: 'Hand pressure', difficulty: 1, videoSearch: 'jaw resistance exercise facial',
  },
  {
    id: 79, name: 'Ball Squeeze Chin', group: 'Chin', muscles: ['Chin', 'Jaw', 'Neck'], type: 'home',
    equipment: 'Small ball', difficulty: 1, videoSearch: 'chin jaw ball squeeze exercise',
  },
  {
    id: 80, name: 'Face Pull (high)', group: 'Chin', muscles: ['Rear Delts', 'Lower Traps', 'Chin area'], type: 'gym',
    equipment: 'Cable machine', difficulty: 1, videoSearch: 'high face pull rear delt trap tutorial',
  },
]

const COUNTS_BY_GROUP = new Map()
EXERCISES.forEach(({ group }) => COUNTS_BY_GROUP.set(group, (COUNTS_BY_GROUP.get(group) || 0) + 1))

// Easiest first
const SORTED_EXERCISES = [...EXERCISES].sort((a, b) => (
  a.difficulty - b.difficulty || a.group.localeCompare(b.group) || a.name.localeCompare(b.name)
))

/** The muscle groups to choose from, with how many exercises are in each */
export const MUSCLE_GROUPS = [
  { name: ALL, emoji: '💪' },
  { name: 'Chest', emoji: '🫁' },
  { name: 'Back', emoji: '🔙' },
  { name: 'Shoulders', emoji: '🔝' },
  { name: 'Biceps', emoji: '💪' },
  { name: 'Triceps', emoji: '✋' },
  { name: 'Legs', emoji: '🦵' },
  { name: 'Glutes', emoji: '🍑' },
  { name: 'Core', emoji: '⚡' },
  { name: 'Cardio', emoji: '❤️' },
  { name: 'Neck', emoji: '🧣' },
  { name: 'Chin', emoji: '🦷' },
].map(group => ({ ...group, count: group.name === ALL ? EXERCISES.length : COUNTS_BY_GROUP.get(group.name) }))

// Each one's colour is in index.css, under data-exercise-type and data-difficulty
export const TYPE_LABELS = { gym: '🏋️ Gym', home: '🏠 Home', both: '🔀 Both' }
export const DIFFICULTY_LABELS = { 1: 'Beginner', 2: 'Intermediate', 3: 'Advanced' }

// An exercise for both shows under gym and home too
function matchesType(exercise, type) {
  return type === ALL || exercise.type === type || exercise.type === 'both'
}

/** The exercises that match every filter, easiest first. The search looks at their names and muscles. */
export function filterExercises({ group, type, difficulty, search }) {
  const text = search.toLowerCase()

  return SORTED_EXERCISES.filter(exercise => (
    (group === ALL || exercise.group === group) && matchesType(exercise, type)
    && (difficulty === ALL || exercise.difficulty === difficulty)
    && [exercise.name, ...exercise.muscles].some(name => name.toLowerCase().includes(text))
  ))
}

export function getVideoSearchUrl({ videoSearch }) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(videoSearch)}`
}
