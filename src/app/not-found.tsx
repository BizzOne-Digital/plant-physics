import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <section className="bg-ink py-28 text-center text-white">
      <div className="container-x">
        <LogoMark className="mx-auto h-16 w-20" />
        <p className="eyebrow-gold mt-8">Error 404</p>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">This page could not be found</h1>
        <p className="mx-auto mt-4 max-w-md text-white/70">The page you&apos;re looking for may have moved or no longer exists.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="red">Back to Home</ButtonLink>
          <ButtonLink href="/products" variant="outline-gold">Browse Products</ButtonLink>
        </div>
      </div>
    </section>
  );
}
