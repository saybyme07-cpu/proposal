"use client";

import { useEffect, useMemo, useRef } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import Script from "next/script";

interface PreviewClientProps {
  htmlContent: string;
  slug: string;
}

interface ProposalPayload {
  slug?: string;
  senderName: string;
  recipientName: string;
  question: string;
  message: string;
  celebrations: string[];
}

function decodeFallbackHash(): ProposalPayload | null {
  if (typeof window === "undefined") return null;
  try {
    const hash = window.location.hash || "";
    const match = hash.match(/[#&]d=([^&]+)/);
    if (!match) return null;
    const b64 = match[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = b64 + "===".slice((b64.length + 3) % 4);
    const jsonStr = decodeURIComponent(escape(atob(padded)));
    const parsed = JSON.parse(jsonStr);
    if (parsed && typeof parsed === "object" && (parsed.s || parsed.senderName)) {
      return {
        senderName: String(parsed.s || parsed.senderName || "Someone Special"),
        recipientName: String(parsed.r || parsed.recipientName || "Special One"),
        question: String(parsed.q || parsed.question || "Will you be mine?"),
        message: String(parsed.m || parsed.message || ""),
        celebrations: Array.isArray(parsed.c || parsed.celebrations)
          ? parsed.c || parsed.celebrations
          : ["memories", "fireworks"],
      };
    }
  } catch (err) {
    console.warn("Unable to decode fallback proposal payload:", err);
  }
  return null;
}

export default function PreviewClient({ htmlContent, slug }: PreviewClientProps) {
  const proposal = useQuery(api.proposals.getProposalBySlug, slug ? { slug } : "skip");
  const markAccepted = useMutation(api.proposals.markAccepted);

  const fallbackProposal = useMemo(() => {
    if (proposal === null) {
      return decodeFallbackHash();
    }
    return null;
  }, [proposal]);

  const activeProposal: ProposalPayload | null | undefined =
    proposal === undefined ? undefined : proposal || fallbackProposal;

  const initializedSlugRef = useRef<string | null>(null);

  const syncProposalToClient = (data: ProposalPayload) => {
    sessionStorage.setItem("saybyme_sender", data.senderName || "");
    sessionStorage.setItem("saybyme_recipient", data.recipientName || "");
    sessionStorage.setItem("saybyme_question", data.question || "Will you be mine?");
    sessionStorage.setItem("saybyme_message", data.message || "");
    sessionStorage.setItem(
      "saybyme_celebrations",
      JSON.stringify(data.celebrations || ["memories", "fireworks"])
    );

    (window as any).__SAYBYME_PROPOSAL__ = data;
    (window as any).__SAYBYME_RECIPIENT_MODE__ = true;
    (window as any).__SAYBYME_ON_ACCEPT__ = () => {
      if (slug && proposal) {
        markAccepted({ slug }).catch((err) => console.error("Error marking accepted:", err));
      }
    };

    document.body.classList.add("recipient-view");
  };

  useEffect(() => {
    if (!activeProposal) return;

    syncProposalToClient(activeProposal);

    // Only initialize UI experience once per slug; markAccepted updates re-render Convex query
    if (initializedSlugRef.current !== slug) {
      initializedSlugRef.current = slug;
      if (typeof (window as any).initSayByMe === "function") {
        (window as any).initSayByMe();
      }
    }
  }, [activeProposal, slug, markAccepted]);

  // Loading state
  if (activeProposal === undefined) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #FFF5F7 0%, #FFCCD5 100%)",
          fontFamily: "'Quicksand', sans-serif",
          color: "#92364C",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <div style={{ fontSize: "52px" }} className="sbm-bob">
          💌
        </div>
        <h2 style={{ fontFamily: "'Caveat', cursive", fontSize: "32px", marginTop: "16px" }}>
          Opening your surprise...
        </h2>
        <p style={{ fontSize: "14px", color: "#A45D6C", marginTop: "6px" }}>
          Preparing something special just for you ✨
        </p>
      </div>
    );
  }

  // Not found state
  if (activeProposal === null) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "linear-gradient(135deg, #FFF5F7 0%, #FFCCD5 100%)",
          fontFamily: "'Quicksand', sans-serif",
          color: "#92364C",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <div style={{ fontSize: "48px" }}>💔</div>
        <h2 style={{ fontFamily: "'Caveat', cursive", fontSize: "34px", marginTop: "14px" }}>
          Surprise Not Found
        </h2>
        <p style={{ maxWidth: "340px", fontSize: "15px", color: "#A45D6C", marginTop: "8px", lineHeight: "1.4" }}>
          This love letter link may be invalid or no longer available.
        </p>
        <Link
          href="/"
          className="sbmPrimaryBtn sbm-pop"
          style={{
            marginTop: "24px",
            textDecoration: "none",
            padding: "12px 28px",
            fontSize: "15px",
            display: "inline-block",
          }}
        >
          Create your own surprise 💖
        </Link>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .recipient-view #step-1,
        .recipient-view #step-2,
        .recipient-view #step-3,
        .recipient-view #step-4,
        .recipient-view #step-5,
        .recipient-view .steps,
        .recipient-view .stepText,
        .recipient-view .step7TitleSection,
        .recipient-view .step7Grid > div:nth-child(2),
        .recipient-view .step7BottomAction,
        .recipient-view .replayBtn,
        .recipient-view .top,
        .recipient-view .foot,
        .recipient-view #bear-container,
        .recipient-view #legalModalBackdrop {
          display: none !important;
        }
        .recipient-view #step-7 {
          display: flex !important;
        }
      `}</style>
      <div className="recipient-view" dangerouslySetInnerHTML={{ __html: htmlContent }} suppressHydrationWarning />
      <Script
        src="/script.js?v=21"
        strategy="afterInteractive"
        onReady={() => {
          if (activeProposal) {
            syncProposalToClient(activeProposal);
          }
          if (typeof (window as any).initSayByMe === "function") {
            (window as any).initSayByMe();
          }
        }}
      />
    </>
  );
}
