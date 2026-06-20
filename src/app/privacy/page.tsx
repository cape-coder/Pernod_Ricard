"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <main className="flex-grow bg-white py-24 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-dark-blue hover:text-mid-blue transition-colors uppercase mb-12"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <p className="text-[11px] font-semibold tracking-wider text-rose uppercase mb-4">
          Regulatory Compliance
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-light text-dark-blue leading-tight mb-8">
          Privacy Policy
        </h1>

        <div className="prose prose-stone max-w-none text-hague-grey text-sm sm:text-base leading-relaxed flex flex-col gap-6">
          <p>
            At Pernod Ricard India, we respect your privacy and are committed to protecting your personal data. This privacy policy informs you about how we look after your personal data when you visit our website and tells you about your privacy rights and how the law protects you.
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-light text-dark-blue mt-6">
            1. Important Information and Who We Are
          </h2>
          <p>
            This website is intended for visitors who are of legal drinking age in their country or state of residence. We do not knowingly collect data relating to individuals under the legal drinking age.
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-light text-dark-blue mt-6">
            2. The Data We Collect About You
          </h2>
          <p>
            Personal data, or personal information, means any information about an individual from which that person can be identified. It does not include data where the identity has been removed (anonymous data). We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
          </p>
          <ul className="list-disc pl-6 flex flex-col gap-2">
            <li>Identity Data includes first name, last name, username or similar identifier, and age verification status.</li>
            <li>Contact Data includes email address and telephone numbers.</li>
            <li>Technical Data includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
          </ul>
          <h2 className="font-serif text-xl sm:text-2xl font-light text-dark-blue mt-6">
            3. Cookies
          </h2>
          <p>
            We use cookie records to store age verification preferences. This is done solely to ensure compliance with legal regulations restricting alcohol-related content to individuals of legal drinking age. We do not use local storage to persist sensitive tracking data without your consent.
          </p>
        </div>
      </div>
    </main>
  );
}
