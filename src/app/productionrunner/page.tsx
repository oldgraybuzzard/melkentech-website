import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'ProductionRunner — Keep production moving.',
  description: 'Connect remote planners with your shop floor. ProductionRunner brings job plans, drawings, production tracking and shipping together. From $299 per location per month.',
  alternates: { canonical: '/productionrunner' },
  openGraph: {
    title: 'ProductionRunner | Keep production moving.',
    description: 'Plan remotely. Keep the floor moving. Know what shipped. Explore per-location pricing and request a demo.',
    url: '/productionrunner',
    type: 'website',
  },
};

const features = [
  ['Plan once. Run it again.', 'Reuse part build plans, drawings and ordered operations. Give planners a faster starting point for repeat work.'],
  ['Keep the floor moving.', 'Tablet-friendly station views put jobs, drawings and production controls within reach. TV boards make priorities visible.'],
  ['Know where the pieces are.', 'Track completed quantities, scrap, rework and partial production through operations, inspection and shipment.'],
  ['Connect the office and the floor.', 'Remote planners and admins can coordinate work through shared job information, messages and notifications.'],
  ['Follow work outside your walls.', 'Track vendor processing and returned parts alongside internal operations, with recorded inspection decisions.'],
  ['Finish the job through shipping.', 'Coordinate packing, ship related jobs together, or fulfill from stock. Record when the product actually leaves.'],
];
const faqs = [
  ['What counts as a location?', 'One physical production facility. Its workstations, TV displays, shifts and remote planners are included in that location subscription. Additional facilities are quoted separately.'],
  ['Do I pay for each operator or TV?', 'No per-user or per-display seat charges for the subscribed location. Give each person their own account for clear accountability and use dedicated display accounts for TVs.'],
  ['Does this replace our ERP?', 'ProductionRunner coordinates shop-floor work alongside your existing systems. ERP references help connect the records; automatic SAP posting and other custom integrations are not included.'],
  ['What does guided onboarding include?', 'Organization setup, assistance with one prepared parts/drawings import, and two training sessions. Station setup is a separate one-time fee. Standard remote station setup covers one operator device and, if used, one station TV player. Hardware, on-site installation, extensive data cleanup, custom integrations and additional training are quoted separately.'],
  ['What about drawings, storage and support?', 'Hosting, updates and standard business-hours support are included. Your written proposal specifies the file-storage allowance, any additional storage charges and support scope before you subscribe. Hardware, internet service and custom development are separate.'],
  ['Can we see it working before subscribing?', 'Yes. Request a demo and tell us about your shop. We will walk through a relevant workflow, confirm the fit and provide a written scope before payment or setup.'],
];
const primary = 'inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400';

export default function ProductionRunnerPage() {
  return (
    <main className="bg-slate-950 text-white">
      <section className="border-b border-white/10">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/apps" className="text-sm text-slate-300 underline underline-offset-4">Melken TechWork / Apps</Link>
            <a href="https://www.getproductionrunner.com/login" className="rounded-lg border border-slate-600 px-4 py-3 font-semibold hover:bg-slate-800">Customer sign in →</a>
          </div>
          <div className="grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <Image src="/brand/productionrunner/productionrunner-white-full.svg" alt="ProductionRunner. Keep production moving. By Melken TechWork." width={920} height={180} priority className="h-auto w-full max-w-lg" />
              <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Know what’s moving.<br />Know what’s next.</h1>
              <p className="mt-6 max-w-xl text-xl leading-8 text-slate-300">Plan remotely. Keep the floor moving. Know what shipped.</p>
              <p className="mt-4 max-w-xl leading-7 text-slate-300">Bring production requests, drawings, station work, inspection and shipping together—so your team can spend less time chasing updates and more time making things.</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#demo" className={primary}>Request a demo</a>
                <a href="#pricing" className="inline-flex min-h-12 items-center rounded-xl border border-slate-500 px-6 py-3 font-semibold hover:bg-slate-800">See pricing</a>
              </div>
              <p className="mt-5 text-sm text-slate-400">Browser-based · Remote planning · Tablet and TV station views</p>
            </div>
            <div className="rounded-3xl border border-slate-700 bg-slate-900 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 pb-5"><h2 className="text-xl font-semibold">Every piece has a next step.</h2><span className="text-xs uppercase tracking-widest text-slate-400">Illustrative workflow</span></div>
              <ol className="mt-6 space-y-5">
                {[
                  ['01', 'Plan & release', 'The part, drawing, material and route—ready for the floor.'],
                  ['02', 'Produce & track', 'Record progress at each station, including partial runs.'],
                  ['03', 'Inspect & pack', 'Keep acceptance, quantities and related jobs connected.'],
                  ['04', 'Ship & report', 'Record physical departure and see the results.'],
                ].map(([number, title, detail]) => <li key={number} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-900 text-sm font-bold text-teal-200">{number}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-300">{detail}</p></div></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-6 py-20" aria-labelledby="workflow-heading">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">Built around the work</p>
        <h2 id="workflow-heading" className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl">From the planner’s desk to the last box out.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{features.map(([title, detail]) => <article key={title} className="rounded-2xl border border-slate-700 bg-slate-900 p-7"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-slate-300">{detail}</p></article>)}</div>
      </section>
      <section id="pricing" className="scroll-mt-24 bg-slate-100 px-6 py-20 text-slate-900" aria-labelledby="pricing-heading">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-800">Simple per-location pricing</p>
          <h2 id="pricing-heading" className="mt-4 text-3xl font-bold sm:text-4xl">Bring the whole shop onboard.</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">One location subscription. Individual accounts for your team. No seat charges for operators, planners or TV screens.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border-2 border-teal-700 bg-white p-8">
              <h3 className="text-xl font-semibold">ProductionRunner</h3><p className="mt-6"><span className="text-5xl font-bold">$299</span><span className="ml-2 text-slate-600">/ location / month</span></p>
              <p className="mt-3 text-slate-600">Or $2,990 per location, billed annually. Save $598 compared with 12 monthly payments.</p>
              <ul className="my-7 space-y-3 text-slate-700">{['Core request-to-shipping workflows', 'Remote planner and admin access', 'Individual users and dedicated TV displays', 'Drawing access, build plans and reporting', 'Cloud hosting, updates and standard support'].map(item => <li key={item}>✓ {item}</li>)}</ul>
              <a href="#demo" className={primary}>Get started with a demo</a>
            </article>
            <article className="rounded-3xl border border-slate-300 bg-white p-8">
              <h3 className="text-xl font-semibold">One-time setup</h3>
              <p className="mt-4 leading-7 text-slate-600">Your total setup cost is the site onboarding fee plus setup for each station we configure.</p>
              <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 px-4 text-slate-900">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
                  <dt className="font-semibold">Site onboarding</dt>
                  <dd className="font-semibold">$750 <span className="font-normal text-slate-600">per location</span></dd>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
                  <dt className="font-semibold">Station setup</dt>
                  <dd className="font-semibold">$295 <span className="font-normal text-slate-600">per station</span></dd>
                </div>
              </dl>
              <p className="mt-6 font-semibold text-slate-900">Site onboarding includes:</p>
              <ul className="mb-7 mt-3 space-y-3 text-slate-700">{['Organization setup', 'One prepared parts/drawings import', 'Two training sessions'].map(item => <li key={item}>✓ {item}</li>)}</ul>
              <p className="leading-7 text-slate-600">Multiple locations, custom integrations, extensive data cleanup or extra training? We’ll scope those with you.</p>
            </article>
          </div>
          <p className="mt-6 text-sm leading-6 text-slate-600">Prices in USD; applicable taxes extra. The software subscription is separate from the one-time setup charges. Storage allowance, additional storage pricing, support scope and service terms are confirmed in your written proposal before purchase. Requesting a demo does not start a subscription or charge your card.</p>
        </div>
      </section>
      <section className="container mx-auto px-6 py-20" aria-labelledby="questions-heading">
        <h2 id="questions-heading" className="text-3xl font-bold">A few things worth knowing.</h2>
        <div className="mt-8 max-w-4xl divide-y divide-slate-700">{faqs.map(([q,a]) => <details key={q} className="py-5"><summary className="cursor-pointer py-2 text-lg font-semibold">{q}</summary><p className="mt-3 leading-7 text-slate-300">{a}</p></details>)}</div>
      </section>
      <section id="demo" className="scroll-mt-24 bg-white px-6 py-20 text-slate-900 dark:bg-gray-900 dark:text-white" aria-labelledby="demo-heading">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-300">Let’s talk about your shop</p><h2 id="demo-heading" className="mt-4 text-3xl font-bold sm:text-4xl">See your workflow in ProductionRunner.</h2><p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">Tell us what you make, how many locations you have, and where work gets held up. We’ll follow up to arrange a demo and discuss the right setup.</p><p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">Demo → written proposal → subscription → guided setup.</p><p className="mt-8 text-sm text-slate-500 dark:text-slate-400">Please don’t include customer drawings, passwords or confidential order details in this form.</p></div>
          <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-700"><ContactForm submitLabel="Request my demo" initialMessage={"I’d like a ProductionRunner demo.\nCompany: \nNumber of locations: \nWhat we make: \nOur biggest workflow challenge: "} /></div>
        </div>
      </section>
    </main>
  );
}
