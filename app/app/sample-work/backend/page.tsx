import type { Metadata } from "next";
import EntryHeader from "@/app/components/shared/EntryHeader";
import Footer from "@/app/components/shared/Footer";
import DiagramCard from "@/app/components/SampleWork/DiagramCard";

export const metadata: Metadata = {
  title: "Sample Work — Backend",
};

const INTRO_BG = "#0a192f";

const ARCHITECTURE_CHART = `
graph TD
  Client["Web / Mobile Client"] -->|HTTPS| Gateway["API Gateway"]
  Gateway --> Auth["Auth Service"]
  Gateway --> Catalog["Catalog Service"]
  Gateway --> Orders["Order Service"]
  Gateway --> Payments["Payment Service"]
  Catalog --> Cache[("Redis Cache")]
  Catalog --> DB[("Postgres")]
  Orders --> DB
  Orders --> Queue[("Message Queue")]
  Queue --> Fulfillment["Fulfillment Worker"]
  Payments --> Provider["External Payment Provider"]
  Fulfillment --> Notify["Notification Service"]
  Notify --> Channel[("Email / SMS")]
`;

const SEQUENCE_CHART = `
sequenceDiagram
  participant U as User
  participant G as API Gateway
  participant A as Auth Service
  participant O as Order Service
  participant D as Database
  participant P as Payment Provider

  U->>G: POST /checkout
  G->>A: Validate session token
  A-->>G: 200 OK (user claims)
  G->>O: Create order
  O->>D: Insert order (pending)
  O->>P: Charge payment
  P-->>O: Payment confirmed
  O->>D: Update order (paid)
  O-->>G: Order confirmation
  G-->>U: 201 Created
`;

const DATA_MODEL_CHART = `
erDiagram
  USER ||--o{ ORDER : places
  ORDER ||--|{ ORDER_ITEM : contains
  PRODUCT ||--o{ ORDER_ITEM : "ordered as"
  PRODUCT }o--|| CATEGORY : belongs_to

  USER {
    uuid id
    string email
    string name
  }
  ORDER {
    uuid id
    uuid user_id
    string status
    numeric total
  }
  ORDER_ITEM {
    uuid id
    uuid order_id
    uuid product_id
    int quantity
    numeric unit_price
  }
  PRODUCT {
    uuid id
    string name
    numeric price
    uuid category_id
  }
  CATEGORY {
    uuid id
    string name
  }
`;

export default function SampleWorkBackendPage() {
  return (
    <div className="min-h-screen text-gray-300" style={{ backgroundColor: INTRO_BG }}>
      <EntryHeader title="Sample Work — Backend" backHref="/sample-work" backLabel="Sample Work" />

      <main className="pt-16">
        <div className="py-16 sm:py-20" style={{ backgroundColor: INTRO_BG }}>
          <div className="container mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">Backend</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">
              System architecture & data modeling
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-300">
              How I&apos;d structure the services, request flow, and data model behind a production-style
              e-commerce checkout — the kind of design that happens before a single UI pixel gets drawn.
            </p>
          </div>
        </div>

        <div className="container mx-auto grid gap-6 px-4 pb-24">
          <DiagramCard
            title="Service architecture"
            description="Requests enter through a single gateway and fan out to focused services, each owning its own data. Orders hand off fulfillment asynchronously via a queue instead of blocking the checkout request."
            chart={ARCHITECTURE_CHART}
          />
          <DiagramCard
            title="Checkout request flow"
            description="A single checkout call, end to end: session validation, order creation, payment capture, and confirmation — with the order persisted as pending before payment even runs, so nothing is lost if a downstream call fails."
            chart={SEQUENCE_CHART}
          />
          <DiagramCard
            title="Core data model"
            description="The relational backbone: users place orders, orders contain line items, and each line item pins the product's price at time of purchase so later price changes don't rewrite order history."
            chart={DATA_MODEL_CHART}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
