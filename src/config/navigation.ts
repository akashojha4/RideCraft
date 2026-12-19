export interface NavItem {
  label: string
  to: string
  /** Other addresses that belong to this item, so it stays highlighted there. */
  also?: readonly string[]
}

export const primaryNav: NavItem[] = [
  { label: 'Learn', to: '/learn', also: ['/glossary'] },
  { label: 'Practise', to: '/practise', also: ['/simulators', '/scenarios', '/challenges', '/checklist'] },
  { label: 'Anatomy', to: '/anatomy' },
  { label: 'Progress', to: '/progress' },
]

/** Whether `pathname` belongs to a menu item (its own address, one below it, or one it covers). */
export const navActive = (item: NavItem, pathname: string) => [item.to, ...(item.also ?? [])].some((p) => pathname === p || pathname.startsWith(`${p}/`))

/** Everything the menu groups away is still listed here. */
export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Learn',
    items: [
      { label: 'Your path', to: '/learn' },
      { label: 'Browse by topic', to: '/learn/topics' },
      { label: 'Anatomy', to: '/anatomy' },
      { label: 'Glossary', to: '/glossary' },
    ],
  },
  {
    title: 'Practise',
    items: [
      { label: 'Rider cockpit', to: '/simulators/cockpit' },
      { label: 'Simulators', to: '/simulators' },
      { label: 'Scenarios', to: '/scenarios' },
      { label: 'Challenges', to: '/challenges' },
      { label: 'Pre-ride checklist', to: '/checklist' },
    ],
  },
]
