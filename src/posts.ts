export const projects = {
  data: {
    name: 'Self-improving data agents',
    description: 'I’m experimenting with how much a data agent can learn about a database from the corrections we make to its SQL queries. I use Formula 1 data and a set of fictitious reporting conventions, so that I can check whether the agent makes use of what we’ve taught it when answering new questions.',
  },
  game: {
    name: 'Melkiria',
    description: 'Melkiria is a tactical role-playing game I’m developing for mobile phones. It also gives me an opportunity to experiment with using AI in the design of the game. Quite often I find it easier to decide how something should work after I’ve had a chance to play it.',
  },
};

export const posts = [
  {
    project: 'data',
    series: projects.data.name,
    installment: 'Part 1 of 5',
    href: '/how-much-business-knowledge-does-a-data-agent-need/',
    title: 'How much business knowledge does a data agent need?',
    summary: 'I asked a data agent 50 questions about Formula 1. All 50 SQL queries ran without errors. Five gave me the results I wanted.',
  },
] satisfies { project: keyof typeof projects; series?: string; installment?: string; href: string; title: string; summary: string }[];
