import type { BlogCategory, BlogPost } from "@/types";

export const blogCategories: ("All" | BlogCategory)[] = [
  "All",
  "Technical Article",
  "AI Experiment",
  "Python Tutorial",
  "Cybersecurity Notes",
  "Dev Experience",
  "Case Study",
];

/**
 * EDITABLE BLOG / LEARNING JOURNEY POSTS
 * Add your own articles, AI experiments, Python notes, or case studies here.
 * Sample posts are clearly flagged with `isPlaceholder: true`.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "sample-python-clean-api-client",
    title: "[Sample] Writing Clean, Resilient API Helpers in Python",
    category: "Python Tutorial",
    publishedAt: "2026-11-15",
    readTime: "4 min read",
    excerpt:
      "A sample learning note illustrating how code blocks, structured explanations, and technical takeaways render in your blog.",
    tags: ["Python", "APIs", "Clean Code"],
    isPlaceholder: true,
    blocks: [
      {
        type: "callout",
        title: "Sample Article Notice",
        text: "This is a template post to demonstrate article typography and syntax-styled code blocks. Edit or replace entries inside data/blog.ts.",
      },
      {
        type: "heading",
        text: "Why Timeouts and Explicit Error Handling Matter",
      },
      {
        type: "paragraph",
        text: "When building Python scripts that talk to external AI or cloud APIs, failing fast with clear timeouts prevents scripts from hanging indefinitely and makes debugging much easier.",
      },
      {
        type: "code",
        language: "python",
        filename: "api_client.py",
        code: `from typing import Any
import urllib.request
import json

def fetch_json(url: str, timeout: float = 10.0) -> dict[str, Any]:
    """Fetch JSON safely with a strict request timeout."""
    req = urllib.request.Request(
        url,
        headers={"Accept": "application/json", "User-Agent": "AbhinavPortfolioLab/1.0"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as response:
        if response.status != 200:
            raise RuntimeError(f"Unexpected status code: {response.status}")
        return json.loads(response.read().decode("utf-8"))`,
      },
      {
        type: "heading",
        text: "Key Takeaways",
      },
      {
        type: "list",
        items: [
          "Always configure explicit network timeouts.",
          "Validate status codes and response structure before processing.",
          "Keep secrets in environment variables rather than source files.",
        ],
      },
    ],
  },
  {
    slug: "sample-cybersecurity-http-headers-notes",
    title: "[Sample] Essential HTTP Security Headers Every Developer Should Know",
    category: "Cybersecurity Notes",
    publishedAt: "2026-11-10",
    readTime: "5 min read",
    excerpt:
      "Sample cybersecurity study notes covering Content-Security-Policy, HSTS, X-Content-Type-Options, and defense-in-depth basics.",
    tags: ["Cybersecurity", "Web Security", "Networking"],
    isPlaceholder: true,
    blocks: [
      {
        type: "callout",
        title: "Sample Study Note",
        text: "Replace this entry in data/blog.ts with your own cybersecurity lab notes, CTF writeups, or defensive checklists.",
      },
      {
        type: "heading",
        text: "Defense-in-Depth at the Browser Boundary",
      },
      {
        type: "paragraph",
        text: "Modern web applications rely on response headers to instruct browsers on how to restrict script execution, prevent MIME-sniffing, and enforce HTTPS.",
      },
      {
        type: "list",
        items: [
          "Strict-Transport-Security (HSTS): Forces HTTPS connections after the first visit.",
          "X-Content-Type-Options: nosniff — stops browsers from guessing file MIME types.",
          "Referrer-Policy: Controls how much URL context leaves your site.",
          "Content-Security-Policy (CSP): Limits trusted origins for scripts, styles, and frames.",
        ],
      },
    ],
  },
  {
    slug: "sample-ai-prompt-engineering-notes",
    title: "[Sample] Structured Thinking for LLM Applications",
    category: "AI Experiment",
    publishedAt: "2026-11-02",
    readTime: "3 min read",
    excerpt:
      "Sample exploration notes on separating system instructions, user context, and deterministic validation when building AI features.",
    tags: ["Generative AI", "LLMs", "Software Architecture"],
    isPlaceholder: true,
    blocks: [
      {
        type: "callout",
        title: "Sample AI Note",
        text: "Use this layout to publish your own LLM experiments, evaluation notes, and Python AI prototypes.",
      },
      {
        type: "heading",
        text: "Treating Prompts Like Software Contracts",
      },
      {
        type: "paragraph",
        text: "Reliable AI features combine clear schema constraints, concise context windows, and fallback handling in application code rather than relying on fragile free-form text parsing.",
      },
      {
        type: "code",
        language: "typescript",
        filename: "schema-example.ts",
        code: `export interface SummaryResult {
  title: string;
  keyPoints: string[];
  confidenceNote: string;
}`,
      },
    ],
  },
];
