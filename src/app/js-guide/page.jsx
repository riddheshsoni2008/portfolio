import Link from "next/link";
import JsGuide from "@/components/JsGuide";

export const metadata = {
  title: "Free JavaScript Guide | Riddhesh Soni",
  description:
    "JavaScript Fundamentals — free beginner guide in Hinglish with code examples. JS Series by Riddhesh Soni.",
  openGraph: {
    title: "JavaScript Fundamentals — Free Guide",
    description: "Zero se JavaScript, simple Hinglish mein. JS Series by Riddhesh Soni.",
    images: ["/js-guide-cover.png"],
  },
};

// Short link for Instagram DMs: the guide card with a one-tap "PDF kholo" button above the fold.
export default function JsGuidePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center">
      <JsGuide standalone />
      <p className="pb-10 text-center text-sm text-[var(--color-muted)]">
        <Link href="/" className="hover:text-[var(--color-mint)] transition-colors">
          Portfolio dekho →
        </Link>
      </p>
    </main>
  );
}
