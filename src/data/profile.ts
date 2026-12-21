export const profile = {
  name: 'Keshav Mohta',
  handle: 'xkeshav',
  hometown: 'Nokha, Bikaner, Rajasthan',
  since: 2009,
  country: 'India',
  stackOverflow: {
    url: 'https://stackoverflow.com/users/155861/xkeshav',
    // Rounded snapshot of the public profile, not a live API response.
    stats: [
      { value: '54K+', label: 'Reputation' },
      { value: '1,275', label: 'Answers' },
      { value: '13M+', label: 'People reached' },
      { value: '47', label: 'Gold badges' },
    ],
  },
  links: [
    { name: 'GitHub', mark: 'GH', description: 'Open-source projects & code', href: 'https://github.com/xkeshav', color: 'green' },
    { name: 'Stack Overflow', mark: 'SO', description: 'Answers & technical discussions', href: 'https://stackoverflow.com/users/155861/xkeshav', color: 'orange' },
    { name: 'npm', mark: 'npm', description: 'Published JavaScript packages', href: 'https://www.npmjs.com/~xkeshav', color: 'rose' },
    { name: 'StackBlitz', mark: 'SB', description: 'Web experiments & prototypes', href: 'https://stackblitz.com/@xkeshav', color: 'blue' },
    { name: 'Ask Ubuntu', mark: 'AU', description: 'Linux questions & answers', href: 'https://askubuntu.com/users/133785/xkeshav', color: 'orange' },
    { name: 'LinkedIn', mark: 'in', description: 'Professional journey & connections', href: 'https://www.linkedin.com/in/xkeshav/', color: 'blue' },
  ],
} as const;
