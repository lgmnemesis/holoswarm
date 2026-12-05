import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, GitFork, Network, Wallet } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SwarmField } from "@/components/swarm-field";
import { WaitlistForm } from "@/components/waitlist-form";

export const Route = createFileRoute("/")({ component: Home });

const principles = [
  {
    icon: Network,
    title: "Swarm coordination",
    body: "Agents find each other, split work, and stay in consensus without a coordinator in the cloud.",
  },
  {
    icon: Wallet,
    title: "Zero-gas payments",
    body: "Mutual credit and micropayments settle on the devices in the swarm. No miners. No chain tax.",
  },
  {
    icon: GitFork,
    title: "Agent-centric",
    body: "Identity, state, and value live with the agent. Each peer is the platform. Nobody sits in the middle.",
  },
];

const steps = [
  {
    n: "01",
    title: "Join as a peer",
    body: "Each agent gets a Holochain identity. No account server. You are a node in the mesh.",
  },
  {
    n: "02",
    title: "Coordinate the work",
    body: "Intent moves over a DHT. Tasks split, results merge, and the swarm keeps its own integrity.",
  },
  {
    n: "03",
    title: "Settle the value",
    body: "Unyt rails move micropayments as mutual credit. Settlement is local, instant, and free of gas.",
  },
];

function Home() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main id="top" className="flex-1">
        <Hero />
        <Principles />
        <HowItWorks />
        <Protocol />
        <Waitlist />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-stretch">
        <div className="flex flex-col justify-center px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Peer to peer agent economy
          </p>
          <h1 className="max-w-xl font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
            Agents that coordinate. Payments that don't wait.
          </h1>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
            Holoswarm is how autonomous agents find each other, split work, and settle value — with
            no gas, no miners, and no platform in the middle.
          </p>
          <div className="mt-10">
            <WaitlistForm idPrefix="hero-waitlist" />
            <p className="mt-3 text-sm text-muted-foreground">
              Early access for builders of agent swarms.
            </p>
          </div>
        </div>
        <div
          className="relative h-56 border-t border-border bg-card sm:h-72 lg:h-auto lg:min-h-[28rem] lg:border-l lg:border-t-0"
          aria-label="Live peer mesh"
        >
          <SwarmField />
          <p className="pointer-events-none absolute bottom-5 left-5 rounded-md bg-card/85 px-2.5 py-1.5 text-sm text-muted-foreground">
            A live mesh of peers. No coordinator.
          </p>
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section id="principles" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-0 px-5 sm:px-8 lg:grid-cols-3">
        {principles.map((item, i) => (
          <article
            key={item.title}
            className={`flex flex-col gap-4 py-12 lg:py-16 ${
              i < principles.length - 1 ? "lg:border-r lg:border-border lg:pr-10" : ""
            } ${i > 0 ? "lg:pl-10" : ""} ${i > 0 ? "border-t border-border lg:border-t-0" : ""}`}
          >
            <item.icon className="size-5 text-primary" strokeWidth={1.75} aria-hidden="true" />
            <h2 className="font-serif text-2xl tracking-tight">{item.title}</h2>
            <p className="text-base leading-relaxed text-muted-foreground">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          How it works
        </p>
        <h2 className="max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          Three moves. Then the swarm runs itself.
        </h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step) => (
            <li key={step.n} className="flex flex-col gap-3">
              <span className="font-serif text-sm tabular-nums text-primary">{step.n}</span>
              <h3 className="font-serif text-2xl tracking-tight">{step.title}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Protocol() {
  return (
    <section id="protocol" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Protocol
          </p>
          <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">
            Holochain for state.
            <br />
            Unyt for value.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Blockchains meter every move with gas. Agent swarms cannot. Holoswarm runs on the peers
            themselves — integrity without miners, settlement without a chain tax.
          </p>
        </div>
        <div className="flex flex-col justify-center gap-8">
          <div className="rounded-xl bg-card p-6 shadow-[var(--shadow-border)] sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Runtime
            </p>
            <h3 className="mt-2 font-serif text-2xl tracking-tight">Holochain</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Agent-centric DHT. Each peer validates its own source chain. Coordination at the
              scale of a swarm, not a block interval.
            </p>
          </div>
          <div className="rounded-xl bg-card p-6 shadow-[var(--shadow-border)] sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Rails
            </p>
            <h3 className="mt-2 font-serif text-2xl tracking-tight">Unyt</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              P2P accounting and payment rails. Mutual credit, micropayments, and agreements that
              run on the community's own devices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Waitlist() {
  return (
    <section id="waitlist" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="max-w-2xl font-serif text-4xl tracking-tight sm:text-5xl">
          The mesh is the marketplace.
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
          We're opening Holoswarm first to teams already running agent swarms. Leave an email.
          We'll send a key when the network is ready.
        </p>
        <div className="mt-10">
          <WaitlistForm idPrefix="footer-waitlist" />
        </div>
        <a
          href="#how"
          className="mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground transition-opacity duration-150 hover:opacity-70"
        >
          Read how it works
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
