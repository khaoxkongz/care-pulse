import { LoginForm } from "@/components/login-form"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/login")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="p-6 md:p-10">
        <div className="flex items-center justify-center">
          <div className="w-full max-w-lg">
            <LoginForm />
          </div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden rounded-xl bg-muted lg:block">
        <img src="/assets/images/onboarding-img.png" alt="Image" className="absolute inset-0 size-full object-cover" />
      </div>
    </div>
  )
}
