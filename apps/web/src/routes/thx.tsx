import { Container, ContainerWrapper } from "@/components/container"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { createFileRoute, Link } from "@tanstack/react-router"
import confetti from "canvas-confetti"
import { CalendarIcon } from "lucide-react"
import * as React from "react"

export const Route = createFileRoute("/thx")({
  component: RouteComponent,
})

function RouteComponent() {
  function handleClick() {
    const duration = 5 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      })
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      })
    }, 250)
  }

  React.useEffect(() => {
    const id = setTimeout(() => {
      handleClick()
    }, 500)

    return () => clearTimeout(id)
  }, [])

  return (
    <div className="relative z-10 flex min-h-svh flex-col">
      <header className="sticky top-0 z-50 w-full">
        <ContainerWrapper>
          <Container className="flex h-(--header-height) items-center justify-center **:data-[slot=separator]:!h-4">
            <Link to="/" className="flex items-center gap-2">
              <img src="/assets/icons/logo-icon.svg" alt="" width={32} height={32} className="size-8" />
              <span className="text-2xl font-bold">CarePulse</span>
            </Link>
          </Container>
        </ContainerWrapper>
      </header>

      <main className="flex flex-1 flex-col">
        <section className="flex flex-1 flex-col items-center justify-center gap-10">
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center justify-center gap-2.5">
              <picture>
                <img src="/assets/gifs/success.gif" alt="" width={300} height={180} className="object-fill" />
              </picture>

              <div className="w-full max-w-xl text-center text-4xl font-bold">
                Your{" "}
                <span className="bg-linear-to-b from-emerald-400 via-emerald-200 via-5% to-emerald-600 bg-clip-text text-transparent">
                  appointment request
                </span>{" "}
                has been successfully submitted!
              </div>
            </div>
            <div className="text-muted-foreground">We'll be in touch shortly to confirm.</div>
          </div>

          <div className="flex items-center gap-6 border-y py-10">
            <div className="text-muted-foreground">Requested appointment details:</div>

            <div
              className={cn(
                "px-3 py-1",
                "inline-flex w-fit items-center gap-1.5 rounded-sm",
                "border border-muted-foreground/30",
                "bg-linear-to-br from-input to-transparent"
              )}
            >
              <Avatar className="size-6">
                <AvatarImage />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <span>Dr. Adam Smith</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-muted-foreground">
              <CalendarIcon className="pointer-events-none size-4 shrink-0" />
              <span>23 June 2024 - 5:00 PM</span>
            </div>
          </div>
        </section>
      </main>

      <Button onClick={handleClick} className="sr-only">
        Trigger Fireworks
      </Button>
    </div>
  )
}
