import { createFileRoute } from '@tanstack/react-router'
import { Button } from '~/ui/Button'

export const Route = createFileRoute('/subpath')({
  component: RouteComponent,
    ssr: false
})

function RouteComponent() {
  return <div>
    <Button />
  </div>
}
