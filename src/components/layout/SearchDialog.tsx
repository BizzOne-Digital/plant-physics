"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { useEscape } from "@/hooks/useEscape";
import { useLockBody } from "@/hooks/useLockBody";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  useEscape(open, onClose);
  useLockBody(open);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
            className="container-x pt-28"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <form
              className="mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-gold/40 bg-ink p-3 shadow-2xl"
              onSubmit={(e) => {
                e.preventDefault();
                onClose();
                router.push(q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : "/products");
              }}
            >
              <Search className="ml-2 size-5 text-gold" aria-hidden />
              <label htmlFor="site-search" className="sr-only">Search herbal products</label>
              <input id="site-search" autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search herbal products…" className="h-12 flex-1 bg-transparent text-lg text-white placeholder:text-white/40 focus:outline-none" maxLength={80} />
              <button type="button" onClick={onClose} className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white" aria-label="Close search">
                <X className="size-5" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
