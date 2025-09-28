// --- All Mock Data in a single file ---
// --- All Mock Data in a single file ---

// --- All Mock Data in a single file ---

// Helper function to generate future dates for mock data
const getFutureDate = (daysToAdd) => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
};

export const counselors = [
  {
    id: 1,
    name: 'Dr. Sarah Smith',
    specialization: 'Anxiety & Depression',
    languages: ['English', 'Hindi'],
    img: 'https://i.pravatar.cc/300?img=1',
    bio: "Dr. Sarah Smith is a licensed clinical psychologist with over 10 years of experience helping students navigate anxiety, depression, and life transitions. Her approach is client-centered and integrates cognitive-behavioral therapy (CBT) and mindfulness techniques.",
    qualifications: ["PhD in Clinical Psychology", "Licensed Professional Counselor (LPC)", "Certified in Mindfulness-Based Stress Reduction"],
    availability: {
      [getFutureDate(2)]: ["09:00 AM", "10:00 AM", "02:00 PM"],
      [getFutureDate(4)]: ["11:00 AM", "03:00 PM"],
      [getFutureDate(5)]: ["09:00 AM", "10:00 AM", "04:00 PM"],
      [getFutureDate(9)]: ["02:00 PM", "03:00 PM"],
    }
  },
  {
    id: 2,
    name: 'Dr. John Davis',
    specialization: 'Academic Stress',
    languages: ['English', 'Telugu'],
    img: 'https://i.pravatar.cc/300?img=2',
    bio: "Dr. John Davis specializes in helping students manage academic pressure, test anxiety, and procrastination. He uses a combination of solution-focused therapy and practical skill-building to help students achieve their academic and personal goals.",
    qualifications: ["PsyD in Counseling Psychology", "Certified Academic Coach", "Member of the National Academic Advising Association"],
    availability: {
      [getFutureDate(3)]: ["10:00 AM", "11:00 AM", "03:00 PM"],
      [getFutureDate(6)]: ["09:00 AM", "04:00 PM"],
      [getFutureDate(7)]: ["10:00 AM", "11:00 AM"],
      [getFutureDate(10)]: ["03:00 PM", "04:00 PM"],
    }
  },
  {
    id: 3,
    name: 'Dr. Emily Wilson',
    specialization: 'Social Anxiety',
    languages: ['English'],
    img: 'https://i.pravatar.cc/300?img=3',
    bio: "Dr. Emily Wilson is passionate about helping students overcome social anxiety and build meaningful connections. She provides a safe and supportive space for students to explore their fears and develop confidence in social situations.",
    qualifications: ["PhD in Social Psychology", "Certified Group Therapist", "Expert in Exposure Therapy"],
     availability: {
      [getFutureDate(2)]: ["09:00 AM", "10:00 AM"],
      [getFutureDate(3)]: ["02:00 PM", "03:00 PM", "04:00 PM"],
      [getFutureDate(8)]: ["09:00 AM"],
      [getFutureDate(11)]: ["10:00 AM", "11:00 AM"],
    }
  },
  // ... rest of your counselors with similar availability objects
];


// --- Existing Data ---
export const studentWellnessData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
  datasets: [
    {
      label: 'Your Wellness Score',
      data: [75, 78, 80, 85, 82, 88],
      borderColor: '#4f46e5',
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      fill: true,
      tension: 0.4,
    },
  ],
};

// ... (previous data remains the same)

export const upcomingAppointments = [
  {
    id: 101,
    counselor: 'Dr. Sarah Smith',
    img: 'https://i.pravatar.cc/300?img=1',
    date: 'September 24, 2025',
    time: '2:00 PM',
    status: 'Confirmed'
  },
  {
    id: 102,
    counselor: 'Dr. John Davis',
    img: 'https://i.pravatar.cc/300?img=2',
    date: 'October 2, 2025',
    time: '11:00 AM',
    status: 'Confirmed'
  }
];

export const recentActivity = [
  { id: 1, type: 'resource', title: 'Understanding Anxiety', time: '2 hours ago', icon: 'video' },
  { id: 2, type: 'chat', title: 'Session with AI Assistant', time: 'Yesterday', icon: 'chat' },
  { id: 3, type: 'resource', title: 'Mindful Meditation Guide', time: '3 days ago', icon: 'audio' },
  { id: 4, type: 'forum', title: 'Posted in Peer Support Forum', time: '3 days ago', icon: 'forum' }
];


export const pastAppointments = [
    {
    id: 201,
    counselor: 'Dr. John Davis',
    img: 'https://i.pravatar.cc/300?img=2',
    date: 'August 15, 2025',
    },
    {
    id: 202,
    counselor: 'Dr. Sarah Smith',
    img: 'https://i.pravatar.cc/300?img=1',
    date: 'July 28, 2025',
    }
];




export const trendData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    { label: 'Avg. Anxiety', data: [5.2, 5.4, 5.1, 5.6, 5.8, 5.7], borderColor: '#4f46e5', backgroundColor: '#4f46e5', tension: 0.4 },
    { label: 'Avg. Academic Stress', data: [7.1, 7.0, 6.8, 7.5, 7.7, 7.6], borderColor: '#22c55e', backgroundColor: '#22c55e', tension: 0.4 },
    { label: 'Avg. Burnout', data: [6.8, 7.2, 6.9, 7.4, 7.6, 7.5], borderColor: '#ef4444', backgroundColor: '#ef4444', tension: 0.4 },
  ],
};



export const resourceUtilizationData = {
  labels: ['Videos', 'Audio Guides', 'Wellness Guides', 'Coping Strategies'],
  datasets: [{
    label: 'Usage Count',
    data: [1250, 980, 760, 1520],
    backgroundColor: ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444'],
  }],
};

export const stressLevelData = {
  labels: ['Low Stress', 'Moderate Stress', 'High Stress'],
  datasets: [{
    label: 'Reported Stress Levels',
    data: [4500, 5800, 2150],
    backgroundColor: ['#4f46e5', '#22c55e', '#f59e0b'],
  }],
};

export const studentYearData = {
  labels: ['First Year', 'Second Year', 'Third Year', 'Fourth Year'],
  datasets: [{
    label: 'Students by Academic Year',
    data: [3500, 3200, 2900, 2850],
    backgroundColor: ['#4f46e5', '#22c55e', '#f59e0b', '#ef4444'],
  }],
};

export const liveFeedData = [
  "New user just completed a psycho-educational video.",
  "Student reported 'High Stress' level via screening tool.",
  "Anonymous peer-to-peer chat started in 'Study Group'.",
  "Counselor booking confirmed for tomorrow at 10 AM.",
  "Student accessed 'Mindfulness Meditation' audio guide.",
  "AI Chatbot initiated with keywords: 'feeling overwhelmed'."
];

export const wordCloudData = ['Anxiety', 'Depression', 'Exam Stress', 'Burnout', 'Loneliness', 'Academic Pressure', 'Social Isolation', 'Coping', 'Mindfulness', 'Well-being'];

export const leaderboardData = [
  { name: 'Sarah J.', points: 1500, title: 'Peer Mentor' },
  { name: 'David M.', points: 1250, title: 'Active Listener' },
  { name: 'Chloe T.', points: 980, title: 'Resource Expert' },
  { name: 'Alex K.', points: 760, title: 'Community Builder' },
];

export const userList = [
    { id: '8c3b9b1e', status: 'Active', activity: '3 hrs ago', sessions: 25 },
    { id: '1a2c3e4f', status: 'Inactive', activity: '5 days ago', sessions: 10 },
    { id: 'd6e5f4g3', status: 'Active', activity: '1 hr ago', sessions: 42 },
    { id: 'e7f6g5h4', status: 'Active', activity: '2 hrs ago', sessions: 18 },
    { id: 'f8g7h6i5', status: 'Inactive', activity: '1 week ago', sessions: 5 },
];

export const resourceContent = [
    { title: 'Coping with Burnout', type: 'Video', language: 'EN', views: '2.4K' },
    { title: 'Anxiety Relaxation', type: 'Audio', language: 'EN', views: '1.8K' },
    { title: 'Stress Management', type: 'Article', language: 'HI', views: '1.2K' },
    { title: 'Building Resilience', type: 'Video', language: 'EN', views: '950' },
    { title: 'Academic Pressure', type: 'Article', language: 'TA', views: '700' },
];