"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { CollapsibleText } from "@/components/collapsible-text";

const LINK_CLASS = "underline";
const LINK_STYLE = { color: "var(--color-text-brand)" } as const;

interface FaqItem {
  question: string;
  /** Plain text for JSON-LD schema. */
  answer: string;
  /** Rich JSX for the visible accordion panel. */
  content: ReactNode;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Which speech-to-text API is the most accurate?",
    answer:
      "On Compare STT, accuracy is measured through blind community votes, not a single lab benchmark. Rankings change as users compare transcriptions side by side. Check the live leaderboard for current ELO scores across Gladia, ElevenLabs, Deepgram, AssemblyAI, Speechmatics, and Mistral.",
    content: (
      <p>
        On Compare STT, accuracy is measured through blind community votes, not
        a single lab benchmark. Rankings change as users compare transcriptions
        side by side. Check the{" "}
        <Link href="/leaderboard" className={LINK_CLASS} style={LINK_STYLE}>
          live leaderboard
        </Link>{" "}
        for current ELO scores across Gladia, ElevenLabs, Deepgram, AssemblyAI,
        Speechmatics, and Mistral.
      </p>
    ),
  },
  {
    question: "How does Compare STT work?",
    answer:
      'Compare STT is a blind, head-to-head test of six commercial speech-to-text APIs: Gladia (Solaria-3), ElevenLabs (Scribe v2), Deepgram (Nova 3), AssemblyAI (Universal-3 Pro), Speechmatics (Enhanced) and Mistral (Voxtral Mini). You record or upload up to two minutes of audio. Two providers transcribe the same audio file in parallel, each through its official SDK or REST API, with no preprocessing, normalization or prompt engineering. You see the results as Model A and Model B and vote for the more accurate transcript, or call a tie. Provider names are revealed only after you vote. Pairs are not picked purely at random. The system chooses among the least-played of the 15 possible provider pairs, so every matchup builds up a similar number of comparisons over time. A coin flip decides which provider appears as Model A. Votes feed an ELO rating, the pairwise system used to rank chess players. Every provider starts at 1,500, the K-factor is 32, and ratings are recomputed in one chronological pass over every vote. The leaderboard shows each provider\'s ELO score, vote count and 95% confidence interval. Rankings stay blurred until the results reach statistical significance. Each vote stores only the two providers compared and the winner. Audio is deleted as soon as transcription finishes, and no transcripts or user accounts are kept. Single-use signed match tokens, a per-session vote cap, a minimum delay before voting and rate limits protect the results from automated voting. The test has known limits. The audio is submitted by users, so the dataset is not controlled, and each voter decides what "better" means. ELO reflects aggregate human preference on real-world audio, not word error rate on a fixed dataset. For word error rate results on public datasets, see Gladia\'s speech-to-text benchmarks. Gladia sponsors the project and pays for every API call. No provider supplied free credits, and the full source code is public on GitHub, so anyone can audit how votes are counted. Read the full methodology',
    content: (
      <>
        <p>
          Compare STT is a blind, head-to-head test of six commercial
          speech-to-text APIs: Gladia (Solaria-3), ElevenLabs (Scribe v2),
          Deepgram (Nova 3), AssemblyAI (Universal-3 Pro), Speechmatics
          (Enhanced) and Mistral (Voxtral Mini).
        </p>
        <p className="mt-3">
          You record or upload up to two minutes of audio. Two providers
          transcribe the same audio file in parallel, each through its official
          SDK or REST API, with no preprocessing, normalization or prompt
          engineering. You see the results as Model A and Model B and vote for
          the more accurate transcript, or call a tie. Provider names are
          revealed only after you vote.
        </p>
        <p className="mt-3">
          Pairs are not picked purely at random. The system chooses among the
          least-played of the 15 possible provider pairs, so every matchup
          builds up a similar number of comparisons over time. A coin flip
          decides which provider appears as Model A.
        </p>
        <p className="mt-3">
          Votes feed an ELO rating, the pairwise system used to rank chess
          players. Every provider starts at 1,500, the K-factor is 32, and
          ratings are recomputed in one chronological pass over every vote. The
          leaderboard shows each provider&apos;s ELO score, vote count and 95%
          confidence interval. Rankings stay blurred until the results reach
          statistical significance.
        </p>
        <p className="mt-3">
          Each vote stores only the two providers compared and the winner.
          Audio is deleted as soon as transcription finishes, and no
          transcripts or user accounts are kept. Single-use signed match
          tokens, a per-session vote cap, a minimum delay before voting and
          rate limits protect the results from automated voting.
        </p>
        <p className="mt-3">
          The test has known limits. The audio is submitted by users, so the
          dataset is not controlled, and each voter decides what
          &quot;better&quot; means. ELO reflects aggregate human preference on
          real-world audio, not word error rate on a fixed dataset. For word
          error rate results on public datasets, see Gladia&apos;s{" "}
          <a
            href="https://www.gladia.io/competitors/benchmarks"
            className={LINK_CLASS}
            style={LINK_STYLE}
          >
            speech-to-text benchmarks
          </a>
          .
        </p>
        <p className="mt-3">
          Gladia sponsors the project and pays for every API call. No provider
          supplied free credits, and the{" "}
          <a
            href="https://github.com/gladiaio/compare-stt"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
            style={LINK_STYLE}
          >
            full source code
          </a>{" "}
          is public on GitHub, so anyone can audit how votes are counted.
        </p>
        <p className="mt-3">
          <Link href="/methodology" className={LINK_CLASS} style={LINK_STYLE}>
            Read the full methodology
          </Link>
        </p>
      </>
    ),
  },
  {
    question: "What is ELO scoring?",
    answer:
      "ELO is a pairwise rating system originally used in chess. Each blind vote shifts provider ratings up or down based on expected vs. actual outcomes. See the full methodology and current standings on the leaderboard.",
    content: (
      <p>
        ELO is a pairwise rating system originally used in chess. Each blind
        vote shifts provider ratings up or down based on expected vs. actual
        outcomes. See the full{" "}
        <Link href="/methodology" className={LINK_CLASS} style={LINK_STYLE}>
          methodology
        </Link>{" "}
        and current standings on the{" "}
        <Link href="/leaderboard" className={LINK_CLASS} style={LINK_STYLE}>
          leaderboard
        </Link>
        .
      </p>
    ),
  },
  {
    question: "Which speech-to-text APIs does Compare STT compare?",
    answer:
      "Six providers are in the arena: Gladia (Solaria-3), ElevenLabs (Scribe v2), Deepgram (Nova 3), AssemblyAI (Universal-3 Pro), Speechmatics (Enhanced), and Mistral (Voxtral Mini). Read about each provider's setup in the methodology.",
    content: (
      <p>
        Six providers are in the arena: Gladia (Solaria-3), ElevenLabs (Scribe
        v2), Deepgram (Nova 3), AssemblyAI (Universal-3 Pro), Speechmatics
        (Enhanced), and Mistral (Voxtral Mini). Read about each provider&apos;s
        setup in the{" "}
        <Link href="/methodology" className={LINK_CLASS} style={LINK_STYLE}>
          methodology
        </Link>
        .
      </p>
    ),
  },
  {
    question: "How do I compare speech-to-text APIs?",
    answer:
      "Test each API on audio that matches your real use case: the same languages, accents, audio quality and length you will run in production. Compare word error rate on a labelled sample, then latency, language coverage, features such as diarization, and price per hour. Compare STT adds a fast first pass. Upload or record up to two minutes of your own audio, get two anonymous transcripts from different providers, and vote for the better one before the names are revealed.",
    content: (
      <>
        <p>
          Test each API on audio that matches your real use case: the same
          languages, accents, audio quality and length you will run in
          production. Compare word error rate on a labelled sample, then
          latency, language coverage, features such as diarization, and price
          per hour.
        </p>
        <p className="mt-3">
          Compare STT adds a fast first pass. Upload or record up to two
          minutes of your own audio, get two anonymous transcripts from
          different providers, and vote for the better one before the names
          are revealed.
        </p>
      </>
    ),
  },
  {
    question:
      "What is the difference between an ELO ranking and word error rate?",
    answer:
      "Word error rate counts the share of words a model gets wrong against a human reference transcript on a fixed dataset. An ELO ranking comes from pairwise human votes: each time one transcript is preferred over another, the winning provider gains rating points and the loser drops. Compare STT uses ELO, so its leaderboard reflects which transcripts people prefer on real-world audio, including punctuation and formatting. For word error rate on public datasets, see Gladia's speech-to-text benchmarks.",
    content: (
      <>
        <p>
          Word error rate counts the share of words a model gets wrong against
          a human reference transcript on a fixed dataset. An ELO ranking comes
          from pairwise human votes: each time one transcript is preferred over
          another, the winning provider gains rating points and the loser
          drops.
        </p>
        <p className="mt-3">
          Compare STT uses ELO, so its{" "}
          <Link href="/leaderboard" className={LINK_CLASS} style={LINK_STYLE}>
            leaderboard
          </Link>{" "}
          reflects which transcripts people prefer on real-world audio,
          including punctuation and formatting. For word error rate on public
          datasets, see Gladia&apos;s{" "}
          <a
            href="https://www.gladia.io/competitors/benchmarks"
            className={LINK_CLASS}
            style={LINK_STYLE}
          >
            speech-to-text benchmarks
          </a>
          .
        </p>
      </>
    ),
  },
  {
    question: "Is the comparison fair if Gladia sponsors it?",
    answer:
      "A sponsored test is only as credible as its method. The checks that matter are whether voting is blind, whether every provider gets the same audio, and whether the code is public. On Compare STT, provider names stay hidden until after the vote, every provider receives the same audio file through its official API with no preprocessing, and pairs are balanced so no matchup is over-represented. Gladia pays for every API call, no provider supplied free credits, and the full source code is on GitHub for anyone to audit.",
    content: (
      <>
        <p>
          A sponsored test is only as credible as its method. The checks that
          matter are whether voting is blind, whether every provider gets the
          same audio, and whether the code is public.
        </p>
        <p className="mt-3">
          On Compare STT, provider names stay hidden until after the vote,
          every provider receives the same audio file through its official API
          with no preprocessing, and pairs are balanced so no matchup is
          over-represented. Gladia pays for every API call, no provider
          supplied free credits, and the{" "}
          <a
            href="https://github.com/gladiaio/compare-stt"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
            style={LINK_STYLE}
          >
            full source code
          </a>{" "}
          is on GitHub for anyone to audit.
        </p>
      </>
    ),
  },
  {
    question: "Is the comparison blind?",
    answer:
      "Yes. Provider names and logos are hidden until after you vote. You only see two anonymous transcripts labeled Model A and Model B, reducing brand bias. Learn more in the methodology or read about the project.",
    content: (
      <p>
        Yes. Provider names and logos are hidden until after you vote. You only
        see two anonymous transcripts labeled Model A and Model B, reducing
        brand bias. Learn more in the{" "}
        <Link href="/methodology" className={LINK_CLASS} style={LINK_STYLE}>
          methodology
        </Link>{" "}
        or read{" "}
        <Link href="/about" className={LINK_CLASS} style={LINK_STYLE}>
          about the project
        </Link>
        .
      </p>
    ),
  },
  {
    question: "How often is the leaderboard updated?",
    answer:
      "Rankings update continuously as new votes are submitted. ELO scores are recomputed from the full vote history, so every comparison can shift provider standings. See the live leaderboard for current results.",
    content: (
      <p>
        Rankings update continuously as new votes are submitted. ELO scores are
        recomputed from the full vote history, so every comparison can shift
        provider standings. See the{" "}
        <Link href="/leaderboard" className={LINK_CLASS} style={LINK_STYLE}>
          live leaderboard
        </Link>{" "}
        for current results.
      </p>
    ),
  },
  {
    question: "Who sponsors Compare STT?",
    answer:
      "Compare STT is sponsored by Gladia, a speech-to-text API company. The benchmark is open source and community-driven; see the methodology for full transparency on scoring and provider settings.",
    content: (
      <p>
        Compare STT is sponsored by{" "}
        <a
          href="https://www.gladia.io"
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
          style={LINK_STYLE}
        >
          Gladia
        </a>
        , a speech-to-text API company. The benchmark is open source and
        community-driven; see the{" "}
        <Link href="/methodology" className={LINK_CLASS} style={LINK_STYLE}>
          methodology
        </Link>{" "}
        for full transparency on scoring and provider settings.
      </p>
    ),
  },
];

export function AboutFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      className="border-t pt-10"
      style={{ borderColor: "var(--color-border-tertiary)" }}
      aria-labelledby="about-faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h2
        id="about-faq-heading"
        className="mb-6 type-section-title text-xl"
        style={{ color: "var(--color-text-primary)" }}
      >
        Speech-to-text API comparison FAQs
      </h2>

      <div>
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <CollapsibleText
              key={item.question}
              title={item.question}
              open={isOpen}
              onOpenChange={(open) => setOpenIndex(open ? index : null)}
            >
              {item.content}
            </CollapsibleText>
          );
        })}
      </div>

      <p className="mt-6 text-sm" style={{ color: "var(--color-text-tertiary)" }}>
        See the{" "}
        <Link href="/leaderboard" className="link-text">
          live leaderboard
        </Link>{" "}
        or read the full{" "}
        <Link href="/methodology" className="link-text">
          methodology
        </Link>
        .
      </p>
    </section>
  );
}
