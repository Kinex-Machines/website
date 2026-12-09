// Public, stage-accurate copy and contact configuration live here.
export const company = {
  name: 'Kinex Machines',
  domain: 'https://kinexmachines.com',
  email: 'contact@kinexmachines.com',
  founder: 'Dun Li Chan',
  social: 'https://x.com/dunlichan',
};

export const media = {
  heroPoster: '/media/workshop-concept.webp',
  heroMobile: '/media/workshop-concept-mobile.webp',
  // Add original demo footage and a captions file together when ready.
  demoVideo: '' as string,
  demoCaptions: '' as string,
};

export const approach = [
  {
    title: 'Start with the work.',
    short: 'Find the task',
    copy: 'Every factory has its own way of doing things. We begin with your team, your parts, and one repetitive task worth improving.',
    detail: 'Understand the process. Agree on what a useful result looks like.',
    visual: 'task',
  },
  {
    title: 'Keep the know-how.',
    short: 'Show the motion',
    copy: 'Your operators already know the details that matter. We’re exploring how demonstrations and natural instructions can make that knowledge easier to share with a robot.',
    detail: 'Our first step: a leader arm that a follower arm mirrors.',
    visual: 'teach',
  },
  {
    title: 'Make progress together.',
    short: 'Refine the workflow',
    copy: 'A promising demo is the beginning. The next step is a scoped, supervised pilot: test the workflow, learn from the exceptions, and measure what improves.',
    detail: 'A practical evaluation, shaped around the way your team works.',
    visual: 'refine',
  },
] as const;

export const questions = [
  {
    q: 'What is Kinex building?',
    a: 'We’re developing a simpler way for people to teach robotic arms useful manufacturing tasks. Our focus is the connection between an operator’s knowledge and the robot’s actions, through demonstration and, as the product develops, natural-language instructions.',
  },
  {
    q: 'What can the prototype do today?',
    a: 'Our current SO-101 setup supports supervised leader-to-follower control: a person moves one arm and the other follows. It is a research prototype, not an autonomous production system. The 3D scene on this page is an illustration of the direction we’re exploring.',
  },
  {
    q: 'Who would make a good pilot partner?',
    a: 'We’re interested in Malaysian manufacturers with a specific repetitive handling task and a team willing to help define and evaluate a small pilot. Tell us about the parts, the current process, and what makes the task difficult.',
  },
  {
    q: 'Can this work with our existing robot?',
    a: 'That depends on the arm, controller, tooling and task. We’ll review those together before proposing a pilot. We’re not claiming support for every industrial robot at this stage.',
  },
];
