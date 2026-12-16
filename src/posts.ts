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
    href: '/self-improvement-loops/',
    title: 'Testing a self-improvement loop',
    summary: 'Suppose two versions of a data agent answer 50% of our questions correctly. It makes quite a difference whether they got the same 50% right.',
  },
  {
    project: 'data',
    href: '/counting-customers/',
    title: 'What a data agent needs to know to count customers',
    summary: 'We can calculate the number of customers correctly for every single day of the month and still get the monthly figure wrong. What information should the agent retain when we correct its SQL?',
  },
  {
    project: 'game',
    href: '/melkiria/',
    title: 'Designing an undo button for Melkiria',
    summary: 'I thought I’d use the example of a fairly trivial piece of functionality to illustrate one of the difficulties in specifying what I want an AI coding assistant to implement. It takes me several paragraphs to explain when to enable the button.',
  },
] satisfies { project: keyof typeof projects; href: string; title: string; summary: string }[];
