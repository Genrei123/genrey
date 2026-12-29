import type { PostSummary } from "./posts";

export const YEAR_2026_HREF = "/2026";

type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: string;
};

export interface Year2026Post extends PostSummary {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  thumbnail: { src: string; alt: string };
  imageHeight: number;
  kind: "Technical" | "Personal";
  lead: string;
  sections: ArticleSection[];
  resources?: { label: string; href: string; download?: boolean }[];
}

export const year2026Posts: Year2026Post[] = [
  {
    _id: "local-2026-rcv-ethereum-iot-firebase",
    slug: "rcv-ethereum-raspberry-pi-firebase",
    title: "Building RCV with Ethereum, Raspberry Pi 4, and Firebase",
    date: "2026-12-29",
    excerpt:
      "Team RCV brought together Ethereum, a Raspberry Pi 4, and Firebase for our regulatory compliance system. These are the interfaces, data model, and tests I want to remember from the project.",
    thumbnail: {
      src: "/images/2026/blockchain-iot-firebase.png",
      alt: "The RCV Raspberry Pi 4, certificate approval interface, data model, app controls, and authentication test results.",
    },
    imageHeight: 1350,
    kind: "Technical",
    lead: "RCV was a team project. As thesis project manager, I helped lead the development of our regulatory compliance verification system. We used Ethereum, a Raspberry Pi 4, and Firebase, alongside the web and mobile parts of the platform. Team RCV deserves the credit for bringing those pieces together.",
    sections: [
      {
        heading: "Connecting the device, records, and application",
        paragraphs: [
          "Working with a physical Raspberry Pi made the project feel different from an application that only runs in a browser. The device was one part of a larger system that also had to represent products, scans, certificate approvals, and blockchain records.",
          "The data model helped us keep those relationships visible. Products, product blocks, blockchain information, agents, and scans each had a place. I learned to think through how an action in the application relates to the records behind it.",
        ],
      },
      {
        heading: "Approval controls and Firebase app settings",
        paragraphs: [
          "The certificate screen shows a pending product certificate, its approval count, and the approve and reject actions. It gave us a concrete way to review the workflow rather than discussing records only at the database level.",
          "The app controller brings settings such as QR scanning, profile access, application access, and reports into one place. Seeing those controls beside the device and the data model is a useful reminder of how many parts have to agree in a system like this.",
        ],
      },
      {
        heading: "Keeping test evidence with the project",
        paragraphs: [
          "The saved Jest authentication capture shows 19 passing tests covering sign-in, sign-up, logout, token refresh, and user information. I kept that result with the project images because the behavior behind the interface matters too.",
          "The collage brings together our original project material. The test result is the saved authentication run; it is not an end-to-end verification of every device or Ethereum transaction.",
        ],
      },
    ],
    resources: [
      {
        label: "View the RCV project",
        href: "/projects/rcv-blockchain-enabled-regulatory-compliance-verification-system",
      },
    ],
  },
  {
    _id: "local-2026-docker-compose",
    slug: "learning-docker-compose",
    title: "Getting a local stack running with Docker Compose",
    date: "2026-12-29",
    excerpt:
      "A small web-and-Redis setup helped me connect a Compose file to real containers: dependency ordering, health checks, localhost ports, and a persistent volume.",
    thumbnail: {
      src: "/images/2026/docker-compose.png",
      alt: "A real compose.yaml and terminal startup showing healthy web and Redis services, followed by the responding Docker Compose page.",
    },
    imageHeight: 1350,
    kind: "Technical",
    lead: "Docker Compose became easier to understand when I could put the configuration beside the containers it started. For this learning sample, I used an nginx web page and Redis, then checked both services from the terminal.",
    sections: [
      {
        heading: "What the Compose file describes",
        paragraphs: [
          "The web service builds a local image and maps its HTTP port to localhost:3002. Redis has a named volume and a health check. The web service waits for that health check before starting, so the dependency is expressed in the configuration.",
          "The web page is static and does not query Redis. This exercise is about starting and checking a group of services, rather than demonstrating an application cache.",
        ],
        bullets: [
          "A build describes where the web image comes from.",
          "Port mapping makes the page reachable from the host.",
          "Health checks distinguish a started container from a ready service.",
          "A named volume keeps Redis data separate from a container's lifecycle.",
        ],
      },
      {
        heading: "Starting the services and checking the result",
        paragraphs: [
          "The initial local build and startup took 7.704 seconds. A clean startup with the images already cached took 5.752 seconds. Those are timings from this machine and this small sample, rather than a general deployment benchmark.",
          "Both services became healthy, redis-cli returned PONG, and the HTTP request returned Hello, Docker Compose! The screenshots show the configuration and the actual terminal run together.",
        ],
        code: "docker compose up -d --build --wait\ndocker compose ps\ndocker compose exec -T cache redis-cli ping\ncurl http://localhost:3002/\ndocker compose down",
      },
      {
        heading: "Keeping the example reproducible",
        paragraphs: [
          "The recording reused an nginx-based image already available from my k3s exercise. The downloadable example uses nginx:alpine as its base so it can be built independently of that local image. Download all three files into one directory before running Compose.",
          "Stopping the stack with docker compose down keeps the named Redis volume. That distinction between stopping services and removing their data was another useful part of the exercise.",
        ],
      },
    ],
    resources: [
      {
        label: "Download compose.yaml",
        href: "/learning/2026/docker-compose/compose.yaml",
        download: true,
      },
      {
        label: "Download Dockerfile",
        href: "/learning/2026/docker-compose/Dockerfile",
        download: true,
      },
      {
        label: "Download index.html",
        href: "/learning/2026/docker-compose/index.html",
        download: true,
      },
    ],
  },
  {
    _id: "local-2026-k3s-hpa",
    slug: "k3s-kubernetes-horizontal-pod-autoscaling",
    title: "Watching Kubernetes HPA scale from one pod to four",
    date: "2026-12-29",
    excerpt:
      "My local k3s exercise made Horizontal Pod Autoscaling visible: one replica, four replicas under CPU load, and one replica again after the load stopped.",
    thumbnail: {
      src: "/images/2026/k3s-hpa.png",
      alt: "Recorded kubectl output showing four replicas under CPU load and one after scale-down, with the Hello, World! K3s! application.",
    },
    imageHeight: 1350,
    kind: "Technical",
    lead: "I learned a lot about Kubernetes by watching the cluster change while it was running. For this exercise I ran k3s locally through k3d, deployed a small web application, and used an HPA with a 50% CPU utilization target and a range of one to four replicas.",
    sections: [
      {
        heading: "Following the HPA through kubectl",
        paragraphs: [
          "The HPA capture shows the CPU metric rising above its target and the deployment reaching four ready replicas. After the load finished and the scale-down conditions were met, the deployment returned to one replica.",
          "That connected several ideas for me: CPU requests, metrics, the HPA's desired replica count, and the deployment that creates the pods. Looking only at a pod list would have hidden part of that explanation.",
        ],
        code: "kubectl get nodes\nkubectl -n portfolio get hpa\nkubectl -n portfolio get deployment,pods\nkubectl -n portfolio top pods\nkubectl -n portfolio get events --field-selector=reason=SuccessfulRescale",
      },
      {
        heading: "Checking the application as well as the replicas",
        paragraphs: [
          "The application remained reachable through the local service and returned Hello, World! K3s! Checking that response gave the replica counts some context: there was a working application behind the Kubernetes objects.",
          "The images are from a local learning cluster, not a production capacity test or a Raspberry Pi cluster. The earlier Raspberry Pi 4 belongs to the RCV project; this k3s exercise ran through Docker and k3d on my PC.",
        ],
      },
      {
        heading: "What I took from the exercise",
        paragraphs: [
          "HPA became much more concrete once I could see a workload scale up and then scale down. I want to keep that habit of checking the metrics, controller decisions, pods, and application response together as I learn more Kubernetes.",
        ],
      },
    ],
  },
  {
    _id: "local-2026-multisite-cms",
    slug: "learning-multisite-cms-architecture",
    title: "One CMS, separate sites: learning multisite architecture",
    date: "2026-12-29",
    excerpt:
      "A Next.js and Sanity project helped me work through hostname-based routing, domain-specific content, reusable page blocks, and links between two local sites.",
    thumbnail: {
      src: "/images/2026/multisite-cms.png",
      alt: "The Studio and Journal site previews, terminal checks for their architecture routes, and the hostname-based routing explanation.",
    },
    imageHeight: 1350,
    kind: "Technical",
    lead: "The interesting part of this project was how two sites could share a platform while keeping their own content and navigation. I explored a Next.js and Sanity multisite setup using local Studio and Journal domains.",
    sections: [
      {
        heading: "Letting the hostname select the content",
        paragraphs: [
          "The request hostname resolves to a domain key. GROQ queries then select pages whose domain reference matches that key. Two sites can both have a home page without being forced to show the same document.",
          "The local previews use studio.localhost:3000 and journal.localhost:3000. Those addresses belong to the local demonstration; they are not public websites for readers to visit.",
        ],
      },
      {
        heading: "Sharing page blocks without sharing every page",
        paragraphs: [
          "The project reuses schemas and components for blocks such as a hero, content split, call to action, information section, and maps. Each site can compose those blocks around its own pages and navigation.",
          "That is the part I wanted to understand: where the shared structure ends and a site's own content begins. The architecture pages helped make that boundary easier to inspect.",
        ],
      },
      {
        heading: "Verifying both local sites",
        paragraphs: [
          "The browser and HTTP checks verified both domains, both architecture pages, their tenant identities, and their navigation links. The previews execute the real GROQ queries against local sample documents.",
          "A Sanity cloud project was not configured for this run. Cloud editing, authentication, publishing, and live preview are separate parts of the setup that the local demonstration does not establish.",
        ],
      },
    ],
  },
  {
    _id: "local-2026-spring-ai-tool-orchestration",
    slug: "learning-spring-ai-tool-orchestration",
    title: "Learning tool orchestration with Spring AI",
    date: "2026-12-29",
    excerpt:
      "Following tool inputs, results, and conversation state through a Spring AI finance assistant made orchestration much easier to reason about. I verified the workflow with offline tests and real local tools.",
    thumbnail: {
      src: "/images/2026/spring-ai-tool-orchestration.png",
      alt: "A Spring AI offline integration trace with balance, transaction, and CSV tools, followed by the JUnit test results.",
    },
    imageHeight: 1688,
    kind: "Technical",
    lead: "Tool orchestration has been one of the most enjoyable things I have been learning. In spring-ai-agentic-tooling, I followed how an assistant requests a tool, receives the result, and uses that result before continuing the conversation.",
    sections: [
      {
        heading: "Following three tool calls through the loop",
        paragraphs: [
          "The offline integration example asks for a balance, recent transactions, and a CSV export. A scripted model requests getBalance and getRecentTransactions, receives the real results, then requests exportTransactionsCsv before producing its final response.",
          "That run completed three model rounds and three real tool executions. The callbacks, MongoDB reads, streaming execution events, and CSV generation were real local operations; the model decisions were scripted for the test.",
        ],
      },
      {
        heading: "What the tests check",
        paragraphs: [
          "The backend verification finished with 21 passing tests, no failures or errors, and six live-model tests skipped. The checks cover API behavior, tool calling, MongoDB persistence, ordered stream events, and isolated conversation memory. The frontend checks also passed, including three unit tests and its production build.",
          "I chose the offline route for this showcase. It helps me inspect the orchestration without making external AI requests. It does not measure how well a live model chooses tools or behaves across open-ended conversations.",
        ],
      },
      {
        heading: "Keeping the application and its tools understandable",
        paragraphs: [
          "The application has one assistant with six registered tools: getBalance, addExpense, getTotalBudget, getSpendingByCategory, getRecentTransactions, and exportTransactionsCsv. Keeping that inventory visible helped me understand the interface between the conversation and the application.",
          "What I want to keep exploring is the whole path from a request to a tool's arguments, its actual result, and the response that follows. Having those steps observable makes the project fun to investigate.",
        ],
      },
    ],
  },
  {
    _id: "local-2026-bruno-happy",
    slug: "bruno-and-happy-found-a-home",
    title: "Bruno and Happy found a home",
    date: "2026-12-29",
    excerpt:
      "I found these two puppies in the trash and brought them home. Their photos are a personal part of what I want to remember from 2026.",
    thumbnail: {
      src: "/images/2026/bruno-happy.png",
      alt: "Two earlier individual photographs of the rescued puppies beside a newer photograph of Bruno and Happy together at home.",
    },
    imageHeight: 1350,
    kind: "Personal",
    lead: "I picked up these two puppies from the trash. They are Bruno and Happy, and seeing how great they look now makes me happy. I want their story in this collection alongside the projects I worked on this year.",
    sections: [
      {
        heading: "The photos I wanted to keep together",
        paragraphs: [
          "The two individual photos show them earlier on. The newer photo shows them together at home. I kept the original pictures and arranged them into one collage so I could look at that change in one place.",
          "This is a personal achievement I am glad to include in my 2026 record. Giving Bruno and Happy a home belongs here too.",
        ],
      },
    ],
  },
];

export function getYear2026Post(slug: string) {
  return year2026Posts.find((post) => post.slug === slug);
}
