// Fallback content kapag hindi naka-run ang API server —
// ito rin ang seed data ng server, para pareho lagi ang laman.
export const fallback = {
  projects: [
    {
      title: 'Strawberry Meadow',
      tagline: 'A dreamy little garden diary',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      link: '#',
      icon: 'strawberry',
    },
    {
      title: 'Bunny Bakery',
      tagline: 'Freshly baked pixels every morning',
      description:
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      link: '#',
      icon: 'bunny',
    },
    {
      title: 'Ribbon & Clover',
      tagline: 'A cozy shop for handmade wonders',
      description:
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      link: '#',
      icon: 'bow',
    },
    {
      title: 'Teacup Tales',
      tagline: 'Stories brewed with chamomile',
      description:
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt, neque porro quisquam est qui dolorem ipsum.',
      link: '#',
      icon: 'teacup',
    },
  ],
  posts: [
    { title: 'Lorem ipsum dolor sit amet, consectetur adipiscing', platform: 'YouTube', link: '#' },
    { title: 'Sed do eiusmod tempor incididunt ut labore', platform: 'Instagram', link: '#' },
    { title: 'Ut enim ad minim veniam, quis nostrud', platform: 'Pinterest', link: '#' },
    { title: 'Duis aute irure dolor in reprehenderit', platform: 'TikTok', link: '#' },
    { title: 'Excepteur sint occaecat cupidatat non proident', platform: 'Blog', link: '#' },
    { title: 'Sunt in culpa qui officia deserunt mollit', platform: 'YouTube', link: '#' },
    { title: 'Nemo enim ipsam voluptatem quia voluptas', platform: 'Instagram', link: '#' },
    { title: 'Quis autem vel eum iure reprehenderit', platform: 'Blog', link: '#' },
  ],
  awards: [
    {
      title: 'Golden Carrot Award',
      project: 'Strawberry Meadow',
      date: 'April 2026',
      kind: 'Site of the Day',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
      link: '#',
    },
    {
      title: 'Honeycomb Honors',
      project: 'Bunny Bakery',
      date: 'March 2026',
      kind: 'Developer Award',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
      link: '#',
    },
    {
      title: 'Pink Ribbon Prize',
      project: 'Ribbon & Clover',
      date: 'January 2026',
      kind: 'Honorable Mention',
      description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.',
      link: '#',
    },
    {
      title: 'Clover Leaf Laurel',
      project: 'Teacup Tales',
      date: 'November 2025',
      kind: 'Special Kudos',
      description: 'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',
      link: '#',
    },
  ],
  faqs: [
    {
      question: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
      answer:
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',
    },
    {
      question: 'Ut enim ad minima veniam, quis nostrum exercitationem?',
      answer:
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
    },
    {
      question: 'Quis autem vel eum iure reprehenderit qui in ea?',
      answer:
        'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.',
    },
    {
      question: 'Temporibus autem quibusdam et aut officiis debitis?',
      answer:
        'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.',
    },
    {
      question: 'Nam libero tempore, cum soluta nobis est eligendi?',
      answer:
        'Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.',
    },
  ],
}
