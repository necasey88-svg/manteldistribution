import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, PackageCheck, Truck } from "lucide-react";
import { Container } from "@/components/container";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { formatCurrency } from "@/lib/utils";
import { getProductBySlug, products } from "@/lib/data/products";

export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}

export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const p=getProductBySlug(slug); if(!p) notFound();
 return <Container className="py-10">
  <Link href="/products" className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink"><ArrowLeft size={15}/> All ten mantels</Link>
  <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
   <div className="relative aspect-[4/3] overflow-hidden bg-stone-100"><Image src={p.image} alt={`${p.name} precast mantel`} fill priority className="object-cover" sizes="(max-width:1024px) 100vw, 55vw"/></div>
   <div className="lg:py-4">
    <p className="eyebrow text-ember">{p.collection} · {p.sku}</p><h1 className="mt-3 font-serif text-5xl">{p.name}</h1><p className="mt-5 text-lg leading-8 text-ink-soft">{p.description}</p>
    <div className="mt-7 rounded-sm bg-cream p-5"><p className="text-xs uppercase tracking-[.15em] text-ember">Why dealers carry it</p><p className="mt-2 text-sm leading-6 text-ink">{p.dealerStory}</p></div>
    <div className="mt-8 grid grid-cols-2 gap-6 border-y border-line py-6"><div><p className="text-xs text-ink-soft">Suggested retail</p><p className="mt-1 text-xl font-semibold">{formatCurrency(p.msrpCents)}</p><Link href="/dealer/login" className="mt-1 inline-block text-xs font-semibold text-ember-dark underline underline-offset-2">Sign in for dealer net</Link></div><div><p className="text-xs text-ink-soft">Production lead</p><p className="mt-1 text-xl font-semibold">{p.leadTimeDays} days</p></div></div>
    <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2"><div><dt className="text-ink-soft">Typical size range</dt><dd className="font-medium">{p.dimensions}</dd></div><div><dt className="text-ink-soft">Approx. ship weight</dt><dd className="font-medium">{p.weightLbs} lb + crate</dd></div><div><dt className="text-ink-soft">Minimum order</dt><dd className="font-medium">{p.minOrderQty} unit</dd></div><div><dt className="text-ink-soft">Availability</dt><dd className="font-medium">{p.inStock?"Core production":"Scheduled production"}</dd></div></dl>
    <div className="mt-7 grid gap-5 sm:grid-cols-3"><div><p className="text-xs text-ink-soft">Finish options</p><div className="mt-2 flex flex-wrap gap-2">{p.finishes.map(f=><span key={f} className="rounded-full border border-line px-3 py-1.5 text-xs">{f}</span>)}</div></div><div><p className="text-xs text-ink-soft">Core colors</p><div className="mt-2 flex flex-wrap gap-2">{p.colors.map(c=><span key={c} className="rounded-full border border-line px-3 py-1.5 text-xs">{c}</span>)}</div></div><div><p className="text-xs text-ink-soft">Optional hearth</p><div className="mt-2 flex flex-wrap gap-2"><span className="rounded-full border border-line px-3 py-1.5 text-xs">Ogee Edge</span><span className="rounded-full border border-line px-3 py-1.5 text-xs">Square Edge</span></div></div></div>
    <div className="mt-8 flex flex-wrap gap-3"><AddToCartButton product={p}/><Link href="/shipping-freight" className="button-outline">Request a freight quote</Link></div>
    <section className="mt-8 rounded-sm border border-line bg-white p-5">
      <p className="text-xs uppercase tracking-[.15em] text-ember">Technical sales notes</p>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-ink-soft">
        <li><strong className="text-ink">Spec package:</strong> final dimensional drawings, opening compatibility, and clearance notes are issued with the job quote.</li>
        <li><strong className="text-ink">Finish samples:</strong> request samples before committing to stocked displays or multi-unit orders.</li>
        <li><strong className="text-ink">Freight data:</strong> quote requests should include SKU, finish, quantity, destination ZIP, dock/liftgate needs, and delivery window.</li>
      </ul>
    </section>
    <div className="mt-7 grid gap-3 text-xs text-ink-soft"><span className="flex items-center gap-2"><Check size={15} className="text-ok"/>Trade-only dealer support</span><span className="flex items-center gap-2"><PackageCheck size={15} className="text-ok"/>Crated and palletized</span><span className="flex items-center gap-2"><Truck size={15} className="text-ok"/>Commercial LTL nationwide</span></div>
   </div>
  </div>
 </Container>;
}
