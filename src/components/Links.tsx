import { GlassButton } from '@/components/liquid-glass/glass-button'

export default function Links() {
  return (
    <GlassButton asChild size="sm" material="tinted" className="bg-sky-50 text-sky-900 dark:bg-sky-200 dark:text-sky-950">
      <a href="https://github.com/wintery-software">GitHub</a>
    </GlassButton>
  )
}
