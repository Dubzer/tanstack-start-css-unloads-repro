import { createFileRoute } from '@tanstack/react-router'
import { Button } from '~/ui/Button';

export const Route = createFileRoute('/')({
  component: Home,
  ssr: false
})


function Home() {
  return (
    <div>
      <Button />
    </div>
  )
}
