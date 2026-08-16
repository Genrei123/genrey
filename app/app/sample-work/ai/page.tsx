import type { Metadata } from "next";
import EntryHeader from "@/app/components/shared/EntryHeader";
import Footer from "@/app/components/shared/Footer";
import DiagramCard from "@/app/components/SampleWork/DiagramCard";

export const metadata: Metadata = {
  title: "Sample Work — AI Automation",
};

const INTRO_BG = "#0a192f";

const AGENT_CHART = `
graph TD
  Query["User Query"] --> Router{"Intent Router"}
  Router -->|"Simple Q&A"| RAG["Retrieval: Vector Search"]
  Router -->|"Action needed"| Tools["Tool-Calling Agent"]
  RAG --> VectorDB[("Vector Store")]
  VectorDB --> Context["Relevant Context"]
  Context --> LLM["LLM Synthesis"]
  Tools --> API1["CRM API"]
  Tools --> API2["Calendar API"]
  Tools --> API3["Email / Slack API"]
  API1 --> LLM
  API2 --> LLM
  API3 --> LLM
  LLM --> Guard{"Confidence / Safety Check"}
  Guard -->|"High confidence"| Respond["Auto-respond to User"]
  Guard -->|"Low confidence"| Human["Human-in-the-loop Review"]
  Human --> Respond
`;

const TRIAGE_CHART = `
flowchart LR
  Inbox["Incoming Ticket"] --> Classify["LLM Classification"]
  Classify --> Priority{"Priority"}
  Priority -->|"Urgent"| Page["Page On-call Engineer"]
  Priority -->|"Normal"| Queue["Support Queue"]
  Classify --> Sentiment["Sentiment Analysis"]
  Sentiment -->|"Negative + VIP"| Escalate["Escalate to Manager"]
  Queue --> Draft["LLM Drafts Reply"]
  Draft --> Reviewer{"Auto-send eligible?"}
  Reviewer -->|"Yes"| Send["Send Reply"]
  Reviewer -->|"No"| Agent["Human Agent Edits"]
  Agent --> Send
  Send --> Log["Log to CRM + Analytics"]
`;

export default function SampleWorkAiPage() {
  return (
    <div className="min-h-screen text-gray-300" style={{ backgroundColor: INTRO_BG }}>
      <EntryHeader title="Sample Work — AI Automation" backHref="/sample-work" backLabel="Sample Work" />

      <main className="pt-16">
        <div className="py-16 sm:py-20" style={{ backgroundColor: INTRO_BG }}>
          <div className="container mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">AI Automation</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">
              Agent & automation workflows
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-300">
              Two ways LLMs earn their keep beyond a chat window: routing a query to the right retrieval or
              tool, and running an end-to-end automation with a human kept in the loop where it matters.
            </p>
          </div>
        </div>

        <div className="container mx-auto grid gap-6 px-4 pb-24">
          <DiagramCard
            title="Agent request routing"
            description="An intent router decides whether a query needs a lookup (RAG over a vector store) or an action (tool calls to real systems). A confidence gate keeps low-certainty answers out of users' hands until a human signs off."
            chart={AGENT_CHART}
          />
          <DiagramCard
            title="Support ticket triage automation"
            description="Every incoming ticket gets classified and sentiment-scored on arrival. Urgent tickets page an engineer immediately; the rest get an LLM-drafted reply that either auto-sends or routes to a human editor first, based on an eligibility check."
            chart={TRIAGE_CHART}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
