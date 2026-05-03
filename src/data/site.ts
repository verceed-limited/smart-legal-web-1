import { Briefcase, Gavel, Heart, Home, Lightbulb, Users, type LucideIcon } from "lucide-react";
import attorney1 from "@/assets/attorney-1.jpg";
import attorney2 from "@/assets/attorney-2.jpg";
import attorney3 from "@/assets/attorney-3.jpg";
import attorney4 from "@/assets/attorney-4.jpg";

export interface PracticeArea {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  long: string;
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: "corporate-law",
    title: "Corporate Law",
    icon: Briefcase,
    short: "Mergers, acquisitions, governance and strategic counsel for growing enterprises.",
    long: "We advise public and private companies through the full corporate lifecycle — from formation and venture financing to mergers, acquisitions, and exits. Our team partners with general counsel and boards to deliver pragmatic, business-focused outcomes.",
  },
  {
    slug: "criminal-law",
    title: "Criminal Law",
    icon: Gavel,
    short: "Discreet, vigorous defense in white-collar, federal and state criminal matters.",
    long: "From investigation through trial and appeal, our criminal defense attorneys protect the reputations and freedom of executives, professionals and individuals facing the most serious allegations.",
  },
  {
    slug: "family-law",
    title: "Family Law",
    icon: Heart,
    short: "Compassionate guidance through divorce, custody, and complex family matters.",
    long: "We help clients navigate emotionally charged transitions with discretion and resolve — including high-net-worth divorce, prenuptial agreements, custody and adoption.",
  },
  {
    slug: "real-estate-law",
    title: "Real Estate Law",
    icon: Home,
    short: "Acquisitions, leasing, and development for commercial and residential portfolios.",
    long: "Our real estate group structures and closes complex transactions across asset classes, advising owners, developers, lenders and tenants on every stage of the deal.",
  },
  {
    slug: "intellectual-property",
    title: "Intellectual Property",
    icon: Lightbulb,
    short: "Trademarks, patents, copyrights and IP strategy for innovators and creators.",
    long: "We help clients build, protect and monetize their intellectual property — from clearance and registration to licensing and high-stakes infringement litigation.",
  },
  {
    slug: "employment-law",
    title: "Employment Law",
    icon: Users,
    short: "Workplace counsel, executive agreements, and employment litigation.",
    long: "Our employment lawyers advise employers and senior executives on the full spectrum of workplace issues — including compliance, investigations, severance, and litigation.",
  },
];

export interface Attorney {
  slug: string;
  name: string;
  title: string;
  specialization: string;
  bio: string;
  email: string;
  image: string;
}

export const attorneys: Attorney[] = [
  {
    slug: "james-summit",
    name: "James A. Summit",
    title: "Founding Partner",
    specialization: "Corporate & M&A",
    bio: "James founded Summit & Co. in 1998 after a decade at one of New York's largest firms. He has led more than $40 billion in transactions and is recognized by Chambers USA as a leading corporate lawyer.",
    email: "j.summit@summitco.law",
    image: attorney1,
  },
  {
    slug: "elena-marquez",
    name: "Elena Marquez",
    title: "Managing Partner",
    specialization: "Litigation & Dispute Resolution",
    bio: "Elena heads the firm's litigation practice and has tried cases in federal and state courts across the country. A former federal prosecutor, she brings courtroom-tested judgment to every engagement.",
    email: "e.marquez@summitco.law",
    image: attorney2,
  },
  {
    slug: "marcus-bennett",
    name: "Marcus Bennett",
    title: "Partner",
    specialization: "Criminal & White-Collar Defense",
    bio: "Marcus represents executives, professionals and institutions in sensitive government investigations and white-collar matters, with particular focus on securities and healthcare enforcement.",
    email: "m.bennett@summitco.law",
    image: attorney3,
  },
  {
    slug: "amelia-chen",
    name: "Amelia Chen",
    title: "Partner",
    specialization: "Intellectual Property",
    bio: "Amelia advises technology and life-sciences clients on patent strategy, licensing and IP litigation. She holds a Ph.D. in molecular biology and is registered before the U.S. Patent and Trademark Office.",
    email: "a.chen@summitco.law",
    image: attorney4,
  },
];

export const testimonials = [
  {
    quote:
      "Summit & Co. handled our acquisition flawlessly. Their judgment was the difference between a good deal and a great one.",
    name: "Caroline Whitfield",
    role: "CEO, Northbridge Capital",
  },
  {
    quote:
      "Discreet, decisive, and exceptionally well prepared. I would not trust another firm with a matter of this importance.",
    name: "David Renner",
    role: "Managing Director, Atlas Industries",
  },
  {
    quote:
      "They treated my family's case with the seriousness and humanity it deserved. The result exceeded our expectations.",
    name: "Sandra Patel",
    role: "Private Client",
  },
  {
    quote:
      "World-class IP counsel. Amelia and her team protect what we've spent a decade building.",
    name: "Dr. Owen Harris",
    role: "Founder, Helix Therapeutics",
  },
];

export const faqs = [
  {
    q: "How are consultations conducted?",
    a: "Initial consultations are 45 minutes and may be held in person at our New York office, by phone, or via secure video conference.",
  },
  {
    q: "Is the initial consultation confidential?",
    a: "Absolutely. All communications are protected by attorney-client privilege from your first inquiry forward.",
  },
  {
    q: "How are fees structured?",
    a: "We offer hourly, flat-fee, and hybrid arrangements depending on the matter. Fee structure is discussed transparently before engagement.",
  },
  {
    q: "Do you take cases outside of New York?",
    a: "Yes. Our attorneys are admitted in multiple jurisdictions and routinely handle matters nationally and across borders.",
  },
  {
    q: "How quickly can I be seen?",
    a: "Most consultations are scheduled within 48 hours. For urgent matters, please call our intake line directly.",
  },
];

export const blogPosts = [
  {
    slug: "2026-corporate-governance-trends",
    title: "2026 Corporate Governance Trends Every Board Should Know",
    excerpt:
      "From ESG disclosure rules to AI oversight, the boardroom agenda is shifting. Here's what general counsel are focused on this year.",
    date: "Apr 28, 2026",
    author: "James A. Summit",
    category: "Corporate",
    readTime: "7 min read",
    body: `The boardroom has never been busier. Heightened regulator scrutiny, generative AI risk, and an evolving disclosure landscape have created a year of recalibration.\n\nIn our experience advising more than 80 public-company boards over the past decade, three themes are dominating directors' agendas in 2026.\n\n1. AI oversight. Boards are formalizing AI risk frameworks, with audit and risk committees taking the lead on model governance, third-party AI exposure, and incident reporting.\n\n2. ESG disclosure. With climate disclosure rules now finalized in multiple jurisdictions, companies are investing heavily in data assurance.\n\n3. Cybersecurity expertise. Following the SEC's cyber rules, boards are recruiting directors with hands-on operational security experience.\n\nThe practical takeaway: governance is moving from compliance to capability. Boards that build genuine fluency in these areas will outperform those that merely check the box.`,
  },
  {
    slug: "white-collar-investigations-playbook",
    title: "A Modern Playbook for White-Collar Investigations",
    excerpt:
      "When the government calls, the first 72 hours matter. A practical framework for executives and in-house counsel.",
    date: "Apr 14, 2026",
    author: "Marcus Bennett",
    category: "Criminal Defense",
    readTime: "6 min read",
    body: `The first call from a regulator is rarely the last. How a company responds in the opening days of a government inquiry can dictate the trajectory of the entire matter.\n\nWe recommend a four-phase response framework — Triage, Preserve, Investigate, Engage — built around a small, privileged response team.\n\nKey principles include immediate document preservation, careful witness preparation, and strategic decisions about voluntary disclosure. Above all: speak with counsel before speaking with anyone else.`,
  },
  {
    slug: "navigating-high-net-worth-divorce",
    title: "Navigating a High-Net-Worth Divorce With Discretion",
    excerpt:
      "Complex assets demand sophisticated counsel. Five principles for protecting wealth, family, and reputation.",
    date: "Mar 29, 2026",
    author: "Elena Marquez",
    category: "Family Law",
    readTime: "5 min read",
    body: `High-net-worth divorces are rarely about money alone — they are about preserving the structures, relationships and reputation that took a lifetime to build.\n\nIn our work with founders, executives and inheritors, five principles consistently make the difference: clarity on objectives, expert valuation early, disciplined privacy controls, sensitivity to children, and a path to long-term peace.`,
  },
  {
    slug: "ip-strategy-for-ai-era",
    title: "IP Strategy in the Age of Generative AI",
    excerpt:
      "Patentability, training data, and the new frontiers of trade-secret protection.",
    date: "Mar 11, 2026",
    author: "Amelia Chen",
    category: "Intellectual Property",
    readTime: "8 min read",
    body: `Generative AI is rewriting the rules of intellectual property — and exposing weaknesses in legacy IP strategies.\n\nFor innovators, the right approach blends patent, copyright, and trade-secret protection with disciplined data governance. We unpack the recent USPTO guidance and what it means for inventors leveraging AI tools.`,
  },
];