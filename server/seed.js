const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Contact = require('./models/Contact');
const Feedback = require('./models/Feedback');
const Blog = require('./models/Blog');
const Career = require('./models/Career');
const Team = require('./models/Team');

// Sample data
const sampleFeedback = [
  {
    name: 'Arun Prakash',
    role: 'Founder, Timesone24',
    quote: "Their SEO roadmap and quick technical fixes lifted our organic traffic within weeks. Reporting is clean and on time.",
    rating: 5,
    service: 'seo',
    isFeatured: true
  },
  {
    name: 'Veera Kumar',
    role: 'Founder, Mechatron Motors',
    quote: 'Reliable digital partner. Creative, performance-focused ads with on-time delivery and clear communication.',
    rating: 5,
    service: 'ads',
    isFeatured: true
  },
  {
    name: 'Priya S.',
    role: 'CMO, Urban Threads',
    quote: 'From strategy to execution, the team delivered steady growth with transparent KPIs and weekly insights.',
    rating: 5,
    service: 'strategy',
    isFeatured: true
  },
  {
    name: 'Harini',
    role: 'Owner, Bloom Beauty Studio',
    quote: 'Our website revamp is faster and converts better. Bookings improved and customers love the new flow.',
    rating: 5,
    service: 'web',
    isFeatured: true
  },
  {
    name: 'Rahul Mehta',
    role: 'Director, Northbay Foods',
    quote: 'Google Ads and Meta campaigns cut our CPA while scaling leads. Strong testing cadence and documentation.',
    rating: 5,
    service: 'ads',
    isFeatured: true
  },
  {
    name: 'Sanjay',
    role: 'Founder, DriveNow Rentals',
    quote: 'Content and local SEO boosted discovery. Calls from maps and search increased noticeably.',
    rating: 5,
    service: 'seo',
    isFeatured: true
  },
  {
    name: 'Nivetha',
    role: 'Marketing Lead, EduSpark',
    quote: 'Landing pages, tracking, and creative iteration improved demo signups month over month.',
    rating: 5,
    service: 'web',
    isFeatured: true
  },
  {
    name: 'Akash',
    role: 'Co‑founder, FreshCart',
    quote: 'Clear process—Audit → Strategy → Launch → Optimize. The team is responsive and proactive.',
    rating: 5,
    service: 'strategy',
    isFeatured: true
  }
];

const sampleBlogs = [
  {
    slug: 'seo-checklist-2025',
    title: 'SEO Checklist for 2025',
    excerpt: 'Practical on-page and technical steps to rank higher this year.',
    content: `Search intent, clean information architecture, Core Web Vitals, and helpful content remain key. Start by mapping keywords to pages, improve internal links, and fix performance regressions.`,
    author: 'MarketIQ Team',
    tags: ['seo', 'checklist', '2025'],
    category: 'seo',
    isFeatured: true
  },
  {
    slug: 'google-ads-qa',
    title: 'Google Ads: 7 Quick Wins',
    excerpt: 'From match types to audience signals—small tweaks, big impact.',
    content: `Use exact match for bottom-of-funnel, add audience signals to PMax, tighten geos, and build negative keyword lists. Test RSA pinning sparingly and watch query themes in Reports.`,
    author: 'MarketIQ Team',
    tags: ['google-ads', 'ppc', 'optimization'],
    category: 'ads',
    isFeatured: true
  },
  {
    slug: 'brand-story-framework',
    title: 'Brand Story Framework',
    excerpt: 'Tell a story that converts: problem, guide, plan, success.',
    content: `Clarify the problem your customer faces, position your brand as the guide, present a simple plan, and paint a vivid success outcome. Use the same narrative across site and ads.`,
    author: 'MarketIQ Team',
    tags: ['branding', 'storytelling', 'conversion'],
    category: 'strategy',
    isFeatured: true
  }
];

const sampleCareers = [
  {
    title: 'Performance Marketer',
    type: 'Full-time',
    location: 'Remote (India)',
    description: 'Own Google Ads/Meta accounts, optimize budgets, and scale profitable campaigns.',
    requirements: [
      '2+ years experience in Google Ads and Meta Ads',
      'Strong analytical skills and data-driven approach',
      'Experience with conversion tracking and optimization',
      'Knowledge of A/B testing methodologies'
    ],
    responsibilities: [
      'Manage and optimize Google Ads and Meta campaigns',
      'Analyze performance data and provide insights',
      'Collaborate with clients to achieve their goals',
      'Stay updated with platform changes and best practices'
    ],
    skills: ['Google Ads', 'Meta Ads', 'Analytics', 'Conversion Optimization'],
    department: 'marketing',
    isRemote: true,
    applicationEmail: 'marketiq1010@gmail.com'
  },
  {
    title: 'Content Strategist',
    type: 'Contract',
    location: 'Remote',
    description: 'Plan and brief SEO content that ranks and converts.',
    requirements: [
      '3+ years experience in content strategy',
      'Strong understanding of SEO principles',
      'Experience with content planning and brief writing',
      'Knowledge of keyword research and content optimization'
    ],
    responsibilities: [
      'Develop content strategies for client websites',
      'Create detailed content briefs for writers',
      'Research and identify content opportunities',
      'Monitor content performance and optimize'
    ],
    skills: ['Content Strategy', 'SEO', 'Keyword Research', 'Content Planning'],
    department: 'content',
    isRemote: true,
    applicationEmail: 'marketiq1010@gmail.com'
  },
  {
    title: 'Frontend Developer',
    type: 'Full-time',
    location: 'Hybrid, Chennai',
    description: 'Build fast, accessible websites and landing pages with React/Vite.',
    requirements: [
      '2+ years experience with React and modern JavaScript',
      'Experience with Vite, CSS, and responsive design',
      'Knowledge of web performance optimization',
      'Understanding of SEO best practices'
    ],
    responsibilities: [
      'Develop responsive websites and landing pages',
      'Optimize for performance and SEO',
      'Collaborate with designers and marketers',
      'Maintain and update existing websites'
    ],
    skills: ['React', 'JavaScript', 'CSS', 'Vite', 'Responsive Design'],
    department: 'development',
    isRemote: false,
    applicationEmail: 'marketiq1010@gmail.com'
  }
];

const sampleTeam = [
  {
    name: 'SUGANTHAN A',
    role: 'Founder / Growth Lead',
    bio: 'Passionate about growth marketing and helping businesses scale through data-driven strategies.',
    email: 'suganthansuganthan72@gmail.com',
    phone: '8883113757',
    social: {
      instagram: 'hopzz_.07'
    },
    department: 'leadership',
    isFounder: true,
    skills: ['Growth Marketing', 'Google Ads', 'SEO', 'Analytics'],
    achievements: [
      'Helped 50+ businesses scale their digital presence',
      'Generated over $2M in client revenue through campaigns'
    ]
  },
  {
    name: 'GOBI KRIDHNA S',
    role: 'Founder / Strategy Lead',
    bio: 'Strategic thinker focused on creating comprehensive digital marketing solutions that drive results.',
    email: 'gobikrishna53986@gmail.com',
    phone: '7708753986',
    social: {
      instagram: '_krishna_8808_'
    },
    department: 'leadership',
    isFounder: true,
    skills: ['Strategy', 'Content Marketing', 'Brand Development', 'Client Relations'],
    achievements: [
      'Developed marketing strategies for 100+ businesses',
      'Led team to achieve 95% client satisfaction rate'
    ]
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/marketiq');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Contact.deleteMany({});
    await Feedback.deleteMany({});
    await Blog.deleteMany({});
    await Career.deleteMany({});
    await Team.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Seed data
    await Feedback.insertMany(sampleFeedback);
    console.log('✅ Seeded feedback data');

    await Blog.insertMany(sampleBlogs);
    console.log('✅ Seeded blog data');

    await Career.insertMany(sampleCareers);
    console.log('✅ Seeded career data');

    await Team.insertMany(sampleTeam);
    console.log('✅ Seeded team data');

    console.log('🎉 Database seeded successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding
seedDatabase();
