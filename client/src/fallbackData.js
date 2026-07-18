// Fallback content kapag hindi naka-run ang API server —
// kapareho ng seed data ng server para pareho lagi ang laman.
const artworks = [
  {
    room: 'bunnies',
    title: 'Berry Picking Day',
    caption:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    scene: 'bunny-strawberry',
  },
  {
    room: 'bunnies',
    title: 'A Sip of Chamomile',
    caption:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    scene: 'bunny-teatime',
  },
  {
    room: 'bunnies',
    title: 'Afternoon Nap',
    caption:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    scene: 'bunny-nap',
  },
  {
    room: 'bunnies',
    title: 'Up, Up and Away',
    caption:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    scene: 'bunny-balloon',
  },
  {
    room: 'bunnies',
    title: 'Roses for the Table',
    caption:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    scene: 'bunny-basket',
  },
  {
    room: 'bunnies',
    title: 'A New Friend',
    caption:
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
    scene: 'bunny-butterfly',
  },
  {
    room: 'kitties',
    title: 'Miss Kitty, Herself',
    caption:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    scene: 'kitty-portrait',
  },
  {
    room: 'kitties',
    title: 'Tea for One',
    caption:
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.',
    scene: 'kitty-teatime',
  },
  {
    room: 'kitties',
    title: 'Strawberry Frosting',
    caption:
      'Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias.',
    scene: 'kitty-cupcake',
  },
  {
    room: 'kitties',
    title: 'Tangled Again',
    caption:
      'Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates.',
    scene: 'kitty-yarn',
  },
  {
    room: 'kitties',
    title: 'A Love Note',
    caption:
      'Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime.',
    scene: 'kitty-letter',
  },
  {
    room: 'kitties',
    title: 'Queen of the Meadow',
    caption:
      'Et harum quidem rerum facilis est et expedita distinctio, nam libero tempore cum soluta nobis.',
    scene: 'kitty-crown',
  },
  {
    room: 'garden',
    title: 'Home Sweet Home',
    caption:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    scene: 'garden-home',
  },
  {
    room: 'garden',
    title: 'Picnic for Two',
    caption:
      'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
    scene: 'garden-picnic',
  },
  {
    room: 'garden',
    title: 'Under the Rose Arch',
    caption:
      'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
    scene: 'garden-gate',
  },
  {
    room: 'garden',
    title: 'Morning Chores',
    caption:
      'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.',
    scene: 'garden-watering',
  },
  {
    room: 'garden',
    title: 'By the Picket Fence',
    caption:
      'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti.',
    scene: 'garden-fence',
  },
  {
    room: 'garden',
    title: 'Goodnight, Garden',
    caption:
      'Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi.',
    scene: 'garden-goodnight',
  },
]

export const fallback = {
  bunnies: artworks.filter((a) => a.room === 'bunnies'),
  kitties: artworks.filter((a) => a.room === 'kitties'),
  garden: artworks.filter((a) => a.room === 'garden'),
}
