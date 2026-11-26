/**
 * CONTACT DETAILS - shown on the Contact page and in the footer.
 */
export const contactConfig = {
  email: 'fawadk.shalmani@gmail.com',

  /** Optional. Leave as TODO (hidden) or set e.g. 'Pakistan - Remote friendly'. */
  locationLabel: 'Lahore, Pakistan \u00B7 Open to remote work',

  /** Optional reply-time note under the form. Hidden while TODO. */
  responseNote: 'I usually reply within a few hours.',

  form: {
    subjectMaxLength: 120,
    messageMinLength: 10,
    messageMaxLength: 3000,
    /** Submissions faster than this after the form appears are treated as bots. */
    minSecondsBeforeSubmit: 3,
  },
};