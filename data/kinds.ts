/** The kinds of work on the projects page, in this order. */
export const kinds = {
  stores: { plural: 'Online stores', one: 'Online store' },
  business: { plural: 'Business and community', one: 'Website' },
  education: { plural: 'Education', one: 'Education website' },
  software: { plural: 'Software', one: 'Custom software' },
} as const

export type Kind = keyof typeof kinds
