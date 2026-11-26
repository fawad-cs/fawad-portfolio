/**
 * ABOUT PAGE CONTENT — each section is one chapter of the editorial About page.
 *
 * Sections whose `body` is empty or starts with "TODO" are hidden automatically.
 * Paragraphs: one string per paragraph. Keep facts accurate — nothing here should be invented.
 */
export const about = {
  title: {
    before: 'A developer in',
    accent: 'orbit',
    after: ', still climbing.',
  },

  /** Lead paragraph (larger text). */
  lead:
    "I'm Fawad, an aspiring Full Stack Developer and Creative Web Developer, passionate about building modern, interactive and meaningful digital experiences.",

  quote: 'Every project is an opportunity to learn, experiment and create something extraordinary.',

  /** Big statement on the home page (Intro section). `accent` renders in the italic serif. */
  homeStatement: {
    before: "I'm Fawad — an aspiring Full Stack and Creative Web Developer, building modern, interactive and",
    accent: 'meaningful',
    after: 'digital experiences.',
  },

  /** Quick facts beside the home statement. Rows with a TODO value are hidden. */
  facts: [
    { label: 'Education', value: 'College · Second Year' },
    { label: 'Focus', value: 'Frontend & creative web' },
    { label: 'Toolkit', value: 'HTML · CSS · Bootstrap · JavaScript · React · Webflow' },
    { label: 'Next', value: 'PHP · Laravel' },
  ],

  sections: [
    {
      id: 'introduction',
      label: 'Introduction',
      body: [
        "I'm Fawad, an aspiring Full Stack Developer and Creative Web Developer, passionate about building modern, interactive and meaningful digital experiences.",
      ],
    },
    {
      id: 'background',
      label: 'Background',
      body: ['TODO: how you got into web development (a few sentences, in your own words).'],
    },
    {
      id: 'education',
      label: 'Education',
      body: [
        "I'm currently in my second year of college, studying alongside building my web development skills.",
      ],
    },
    {
      id: 'interests',
      label: 'Development interests',
      body: [
        'Interactive websites, animation, user interface work and 3D on the web — the places where code and design meet.',
      ],
    },
    {
      id: 'creative-approach',
      label: 'Creative approach',
      body: ['TODO: how you approach designing and building a project (in your own words).'],
    },
    {
      id: 'learning-philosophy',
      label: 'Learning philosophy',
      body: [
        'I believe every project is an opportunity to learn, experiment and create something extraordinary.',
      ],
    },
    {
      id: 'current-focus',
      label: 'Current focus',
      body: [
        "So far I've developed skills in HTML, CSS, Bootstrap, JavaScript, React and Webflow, and I'm continuously improving them while exploring new technologies.",
      ],
    },
    {
      id: 'future-goals',
      label: 'Future goals',
      body: [
        'My next learning goals are PHP and Laravel, as I work towards becoming a Full Stack Developer.',
      ],
    },
  ],
};
