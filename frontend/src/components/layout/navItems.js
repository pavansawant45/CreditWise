import {
  ChartLine,
  LayoutDashboard,
  ListChecks,
  SlidersHorizontal,
  UserRound,
} from 'lucide-react'

// Used by both the desktop sidebar and the mobile navigation.
// shortLabel is for the mobile bar, where space is tight.
export const navItems = [
  { path: '/', label: 'Dashboard', shortLabel: 'Dashboard', Icon: LayoutDashboard },
  { path: '/profile', label: 'Financial Profile', shortLabel: 'Profile', Icon: UserRound },
  { path: '/recommendations', label: 'Recommendations', shortLabel: 'Advice', Icon: ListChecks },
  { path: '/simulator', label: 'Score Simulator', shortLabel: 'Simulator', Icon: SlidersHorizontal },
  { path: '/progress', label: 'Progress Tracker', shortLabel: 'Progress', Icon: ChartLine },
]
