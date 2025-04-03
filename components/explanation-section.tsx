import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ExplanationSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>How It Works</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="server-actions">
            <AccordionTrigger>Server Actions</AccordionTrigger>
            <AccordionContent>
              <p className="mb-2">Server Actions are asynchronous functions that execute on the server. In this app:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  The <code>processGreeting</code> function is defined with the <code>&apos;use server&apos;</code>{" "}
                  directive
                </li>
                <li>It receives form data and extracts the name input</li>
                <li>The action validates the input and returns a greeting message</li>
                <li>
                  With Next.js 15.1, Server Actions integrate with React 19&apos;s <code>useActionState</code> hook for
                  improved state management
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="shadcn-ui">
            <AccordionTrigger>Shadcn UI Components</AccordionTrigger>
            <AccordionContent>
              <p className="mb-2">This app uses several Shadcn UI components:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <code>Card</code> - Container for content sections
                </li>
                <li>
                  <code>Input</code> - Styled text input field
                </li>
                <li>
                  <code>Button</code> - Interactive button with loading states
                </li>
                <li>
                  <code>Accordion</code> - Collapsible content sections
                </li>
              </ul>
              <p className="mt-2">
                Shadcn UI provides accessible, customizable components built on Radix UI primitives and styled with
                Tailwind CSS.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="nextjs-features">
            <AccordionTrigger>Next.js 15.1 Features</AccordionTrigger>
            <AccordionContent>
              <p className="mb-2">This app showcases several Next.js 15.1 and React 19 features:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Server Components</strong> - The main page and explanation section are server components
                </li>
                <li>
                  <strong>Client Components</strong> - The form is a client component for interactivity
                </li>
                <li>
                  <strong>Server Actions</strong> - Used for form processing without API routes
                </li>
                <li>
                  <strong>React 19 Hooks</strong> - <code>useActionState</code> for managing form state and{" "}
                  <code>useFormStatus</code> for tracking submission status
                </li>
                <li>
                  <strong>App Router</strong> - File-based routing with the modern Next.js architecture
                </li>
                <li>
                  <strong>Improved Caching</strong> - Next.js 15 has updated caching semantics where fetch requests are
                  no longer cached by default
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  )
}

