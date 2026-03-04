import { Post } from '@/types/posts';

const posts: Post[] = [
  {
    id: '1',
    title: 'Getting Started with AnthonyPress',
    body: `When I built AnthonyPress, my goal was simplicity. I wanted a fast, distraction-free dashboard that developers could extend without friction. This post walks through the core structure and how everything connects.`,
    author: 'Anthony',
    date: '2026-02-10T09:30:00Z',
    comments: [
      {
        id: '1',
        username: 'Jane Doe',
        text: `Anthony, this breakdown makes the architecture very approachable.`,
        date: '2026-02-10T10:15:00Z',
      },
    ],
  },

  {
    id: '2',
    title: 'Design Systems for Modern Dashboards',
    body: `Consistency is everything in UI design. When components follow a system, scaling becomes predictable. In this article, I’ll share how I approach spacing, typography, and reusable patterns.`,
    author: 'Sarah Johnson',
    date: '2026-02-11T11:00:00Z',
    comments: [
      {
        id: '1',
        username: 'Anthony',
        text: `I agree completely. Design consistency makes development smoother.`,
        date: '2026-02-11T12:10:00Z',
      },
    ],
  },

  {
    id: '3',
    title: 'Optimizing React Performance the Right Way',
    body: `Performance issues rarely start big — they accumulate quietly. I focus on memoization, component isolation, and avoiding unnecessary renders. Small improvements compound quickly.`,
    author: 'Michael Chen',
    date: '2026-02-12T08:45:00Z',
    comments: [],
  },

  {
    id: '4',
    title: 'State Management: Keep It Predictable',
    body: `One mistake I see often is overcomplicating state. If your data flow isn’t predictable, debugging becomes painful. I advocate for minimal global state and clear separation of concerns.`,
    author: 'Esther Williams',
    date: '2026-02-13T15:20:00Z',
    comments: [
      {
        id: '1',
        username: 'Daniel',
        text: `This changed how I structure my stores. Much cleaner approach.`,
        date: '2026-02-13T16:00:00Z',
      },
    ],
  },

  {
    id: '5',
    title: 'Deploying Securely to Production',
    body: `Deployment isn’t just pushing code live. It’s about environment configuration, build optimization, and protecting sensitive variables. Here’s my deployment checklist.`,
    author: 'Anthony',
    date: '2026-02-15T09:30:00Z',
    comments: [],
  },

  {
    id: '6',
    title: 'Building Accessible Interfaces',
    body: `Accessibility isn’t optional. Proper semantic HTML, ARIA roles, and keyboard navigation make your dashboard usable for everyone.`,
    author: 'Sarah Johnson',
    date: '2026-02-16T13:40:00Z',
    comments: [],
  },

  {
    id: '7',
    title: 'Form Validation Without the Headache',
    body: `Forms can quickly become messy. I prefer controlled inputs combined with schema validation to keep logic centralized and easy to maintain.`,
    author: 'Anthony',
    date: '2026-02-17T10:15:00Z',
    comments: [
      {
        id: '1',
        username: 'Michael Chen',
        text: `Schema validation definitely scales better than manual checks.`,
        date: '2026-02-17T11:00:00Z',
      },
    ],
  },

  {
    id: '8',
    title: 'Component Reusability at Scale',
    body: `Reusable components reduce duplication and increase maintainability. The key is designing flexible props without overengineering.`,
    author: 'David Brown',
    date: '2026-02-18T14:00:00Z',
    comments: [],
  },

  {
    id: '9',
    title: 'Folder Architecture That Scales',
    body: `As projects grow, folder structure determines clarity. I recommend grouping by feature rather than by file type for larger applications.`,
    author: 'Esther Williams',
    date: '2026-02-19T16:45:00Z',
    comments: [],
  },

  {
    id: '10',
    title: 'From Side Project to Production System',
    body: `Turning a side project into a production-ready system requires discipline. Logging, monitoring, performance testing — these steps separate hobby apps from serious products.`,
    author: 'Anthony',
    date: '2026-02-20T18:30:00Z',
    comments: [
      {
        id: '1',
        username: 'Sarah Johnson',
        text: `This perspective is important. Production changes everything.`,
        date: '2026-02-20T19:00:00Z',
      },
    ],
  },

  {
    id: '11',
    title: 'Testing Strategies for React Applications',
    body: `Writing tests doesn't have to be tedious. Unit tests, integration tests, and end-to-end tests each serve a purpose. I'll share my testing pyramid approach that keeps confidence high without bloat.`,
    author: 'Lisa Park',
    date: '2026-02-21T10:00:00Z',
    comments: [
      {
        id: '1',
        username: 'Michael Chen',
        text: `Your testing pyramid makes so much sense. Much better than testing everything equally.`,
        date: '2026-02-21T11:30:00Z',
      },
      {
        id: '2',
        username: 'David Brown',
        text: `Great breakdown of when to use each testing approach.`,
        date: '2026-02-21T12:15:00Z',
      },
    ],
  },

  {
    id: '12',
    title: 'TypeScript Patterns That Actually Work',
    body: `TypeScript gives us powerful tools, but it's easy to overcomplicate. I focus on clear type definitions, discriminated unions, and avoiding the temptation to use 'any'. These patterns make codebases more maintainable.`,
    author: 'James Wilson',
    date: '2026-02-22T14:20:00Z',
    comments: [],
  },

  {
    id: '13',
    title: 'Database Query Optimization for Beginners',
    body: `Slow queries can ruin performance. Understanding indexes, query plans, and N+1 problems is essential. This guide covers practical optimization strategies that don't require a database PhD.`,
    author: 'Rachel Green',
    date: '2026-02-23T09:45:00Z',
    comments: [
      {
        id: '1',
        username: 'Anthony',
        text: `The N+1 problem explanation was crystal clear. Exactly what I needed.`,
        date: '2026-02-23T10:30:00Z',
      },
    ],
  },

  {
    id: '14',
    title: 'Building Real-time Features with WebSockets',
    body: `Real-time updates transform user experience. WebSockets enable bidirectional communication, but come with complexity. I'll cover connection management, message handling, and graceful degradation strategies.`,
    author: 'Marcus Thompson',
    date: '2026-02-24T16:00:00Z',
    comments: [
      {
        id: '1',
        username: 'Esther Williams',
        text: `The connection pooling section was extremely helpful for our chat application.`,
        date: '2026-02-24T17:30:00Z',
      },
    ],
  },

  {
    id: '15',
    title: 'CSS-in-JS: When and Why to Use It',
    body: `CSS-in-JS solutions offer scoping and dynamic styling, but they're not always the answer. Let's explore when they make sense, the trade-offs, and alternatives like CSS modules.`,
    author: 'Nina Patel',
    date: '2026-02-25T11:30:00Z',
    comments: [],
  },

  {
    id: '16',
    title: 'Error Handling Strategies That Scale',
    body: `Good error handling separates amateur code from professional systems. Learn how to design error hierarchies, implement proper logging, and provide meaningful feedback to users without overwhelming them.`,
    author: 'Kevin Hart',
    date: '2026-02-26T13:15:00Z',
    comments: [
      {
        id: '1',
        username: 'Sarah Johnson',
        text: `Your error boundary pattern is now my go-to approach.`,
        date: '2026-02-26T14:45:00Z',
      },
      {
        id: '2',
        username: 'Lisa Park',
        text: `The logging strategy section deserves its own deep dive.`,
        date: '2026-02-26T15:20:00Z',
      },
    ],
  },

  {
    id: '17',
    title: 'API Design Principles for Modern Backends',
    body: `A well-designed API is a joy to consume. Consistency in naming, clear error responses, proper HTTP status codes, and versioning strategy — these fundamentals matter. Let's build APIs people love to use.`,
    author: 'Owen Blake',
    date: '2026-02-27T15:45:00Z',
    comments: [
      {
        id: '1',
        username: 'Anthony',
        text: `Your HTTP status code recommendations have become our team standard.`,
        date: '2026-02-27T16:30:00Z',
      },
    ],
  },
];

export default posts;
