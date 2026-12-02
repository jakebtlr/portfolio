"use client";

import React from "react";
import LinkButton from "../components/LinkButton";
import HeroCard, { heroRowStyle, heroRowLabelStyle, heroRowValueStyle } from "../components/HeroCard";

const onThisPage = [
    { type: "Project", title: "RockAuto.com E-Commerce Redesign", dates: "Aug–Dec 2025", href: "#projects" },
    { type: "Project", title: "E-Commerce REST API", dates: "Apr–May 2026", href: "#ecommerce-api" },
    { type: "Research", title: "AI Interface Sense-Making Study", dates: "Jan–May 2026", href: "#research" },
];

const cardStyle = {
    backgroundColor: "white",
    border: "1px solid #e1e8ed",
    borderRadius: "4px",
    padding: "2rem",
    marginBottom: "2rem",
    scrollMarginTop: "calc(var(--header-height, 78px) + 1rem)",
};

const sectionTitleStyle = {
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#1a2332",
    marginBottom: "1.5rem",
    paddingBottom: "0.75rem",
    borderBottom: "3px solid #1a2332",
};

function ProjectHeader({ title, meta }) {
    return (
        <>
            <h4 style={{ fontSize: "1.5rem", fontWeight: "600", color: "#1a2332", marginBottom: "0.5rem" }}>{title}</h4>
            <p style={{ fontSize: "0.95rem", color: "#718096", marginBottom: "1.5rem", fontStyle: "italic" }}>{meta}</p>
        </>
    );
}

function Lead({ children }) {
    return (
        <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "#4a5568", marginBottom: "1.5rem" }}>{children}</p>
    );
}

function SubHeading({ children }) {
    return (
        <h5
            style={{
                fontSize: "1rem",
                fontWeight: "600",
                color: "#1a2332",
                marginBottom: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
            }}
        >
            {children}
        </h5>
    );
}

// Problem / role / scope / outcome at a glance: what a product or program reviewer scans for first.
function Snapshot({ items }) {
    return (
        <dl
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
                margin: "0 0 1.75rem 0",
            }}
        >
            {items.map((item) => (
                <div
                    key={item.label}
                    style={{
                        border: "1px solid #e1e8ed",
                        borderRadius: "4px",
                        padding: "1rem",
                        backgroundColor: "#f8f9fa",
                    }}
                >
                    <dt
                        style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color: "#718096",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            marginBottom: "0.4rem",
                        }}
                    >
                        {item.label}
                    </dt>
                    <dd style={{ margin: 0, fontSize: "0.9rem", color: "#2c3e50", lineHeight: "1.6" }}>{item.text}</dd>
                </div>
            ))}
        </dl>
    );
}

function BulletSection({ title, items }) {
    return (
        <div style={{ marginBottom: "1.5rem" }}>
            <SubHeading>{title}</SubHeading>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {items.map((item, index) => (
                    <li
                        key={index}
                        style={{
                            padding: "0.5rem 0 0.5rem 1.5rem",
                            position: "relative",
                            color: "#4a5568",
                            fontSize: "0.95rem",
                            lineHeight: "1.6",
                            borderLeft: "2px solid #e1e8ed",
                            marginLeft: "0.5rem",
                        }}
                    >
                        <span
                            style={{
                                position: "absolute",
                                left: "-5px",
                                width: "8px",
                                height: "8px",
                                backgroundColor: "#1a2332",
                                borderRadius: "50%",
                                top: "1rem",
                            }}
                        ></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function TagSection({ title, tags }) {
    return (
        <div style={{ marginBottom: "1.5rem" }}>
            <SubHeading>{title}</SubHeading>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {tags.map((tag) => (
                    <span
                        key={tag}
                        style={{
                            backgroundColor: "#e1e8ed",
                            color: "#1a2332",
                            padding: "0.4rem 0.9rem",
                            fontSize: "0.85rem",
                            fontWeight: "500",
                            borderRadius: "3px",
                            border: "1px solid #d1d9e0",
                        }}
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
}

function Figure({ href, src, alt, caption }) {
    return (
        <>
            <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: "block", marginBottom: "0.5rem" }}>
                <img
                    src={src}
                    alt={alt}
                    style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        border: "1px solid #e1e8ed",
                        borderRadius: "4px",
                    }}
                />
            </a>
            <p style={{ fontSize: "0.85rem", color: "#718096", fontStyle: "italic", margin: "0 0 1.5rem 0" }}>{caption}</p>
        </>
    );
}

export default function ProjectsPage() {
  return (
    <div
        style={{
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            backgroundColor: "#f8f9fa",
            minHeight: "100vh",
            color: "#2c3e50",
        }}
    >
        {/* Hero */}
        <header
                style={{
                    backgroundColor: "white",
                    padding: "5rem 2rem",
                    borderBottom: "1px solid #e1e8ed",
                }}
            >
                <div
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "2.5rem",
                    }}
                >
                    <div style={{ flex: "1 1 320px" }}>
                    <h2
                        style={{
                            fontSize: "2.25rem",
                            fontWeight: "300",
                            margin: "0 0 1rem 0",
                            color: "#1a2332",
                        }}
                    >
                        Projects &amp; Research
                    </h2>
                    <p
                        style={{
                            fontSize: "1rem",
                            color: "#5a6c7d",
                            maxWidth: "520px",
                            lineHeight: "1.7",
                        margin: 0,
                        }}
                    >
                        Products I&apos;ve taken from a user problem to a working result: framing the problem, setting scope,
                        making the tradeoffs, and building it. Each project leads with the product story, followed by the
                        technical details.
                    </p>
                    </div>

                    <HeroCard title="On this page">
                        {onThisPage.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                style={{ ...heroRowStyle, textDecoration: "none" }}
                                onMouseEnter={(e) => (e.currentTarget.querySelector("[data-title]").style.textDecoration = "underline")}
                                onMouseLeave={(e) => (e.currentTarget.querySelector("[data-title]").style.textDecoration = "none")}
                            >
                                <span style={heroRowLabelStyle}>
                                    {item.type} · {item.dates}
                                </span>
                                <span data-title style={heroRowValueStyle}>
                                    {item.title} ↓
                                </span>
                            </a>
                        ))}
                    </HeroCard>
                </div>
            </header>

        {/* Main Content */}
        <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 2rem" }}>
            <section
                id="projects"
                style={{ marginBottom: "4rem", scrollMarginTop: "calc(var(--header-height, 78px) + 1rem)" }}
            >
                <h3 style={sectionTitleStyle}>Projects</h3>

                {/* RockAuto */}
                <div style={cardStyle}>
                    <ProjectHeader
                        title="RockAuto.com E-Commerce Redesign"
                        meta="Interaction Design Capstone | UNC Charlotte | 6-person cross-functional team | 14 weeks, Aug–Dec 2025"
                    />

                    <Lead>
                        RockAuto sells a huge auto parts catalog through a dated, hard-to-navigate storefront. Our team
                        redesigned the shopping experience end to end. I owned four of the core shopping flows (product
                        detail, cart, checkout, and comparison) from discovery through delivery: I researched what shoppers
                        needed, turned it into specs, designed the flows, and built them.
                    </Lead>

                    <Snapshot
                        items={[
                            {
                                label: "Problem",
                                text: "Shoppers had trouble finding the right part, comparing options, and getting through checkout with confidence.",
                            },
                            {
                                label: "My role",
                                text: "Owner of 4 core shopping flows, covering research, specs, UX design, and front-end build.",
                            },
                            {
                                label: "Scope",
                                text: "Product detail, cart, 3-step checkout, and side-by-side comparison, delivered over a 14-week lifecycle.",
                            },
                            {
                                label: "Outcome",
                                text: "All 4 flows shipped working, with sub-second page loads, and were presented to faculty and peers.",
                            },
                        ]}
                    />

                    <BulletSection
                        title="Product & Delivery"
                        items={[
                            "Ran UI/UX research on the existing site and turned user and stakeholder needs into functional specs for each flow before building",
                            "Scoped the purchase path into a 3-step checkout (shipping → payment → confirmation) with an order summary that stays visible throughout, so shoppers always know what they are paying for",
                            "Added a comparison tool so shoppers can weigh specs and price side by side instead of switching between tabs",
                            "Coordinated with a 6-person team on shared components and data so my flows fit cleanly with features built by teammates",
                            "Presented the final product to faculty and peers, explaining the design decisions and technical tradeoffs behind it",
                        ]}
                    />

                    <BulletSection
                        title="Technical Implementation"
                        items={[
                            "Built responsive product detail pages with dynamic content rendering and similar-product recommendations",
                            "Built the shopping cart with real-time totals, quantity controls, and PostgreSQL-backed persistence",
                            "Implemented the multi-step checkout with form validation and a simulated payment step",
                            "Kept all four pages under one second to load through efficient React rendering and optimized PostgreSQL queries",
                            "Wrote every component in TypeScript with zero type errors",
                        ]}
                    />

                    <TagSection
                        title="Technologies"
                        tags={["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Node.js"]}
                    />

                    <div>
                        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                            <LinkButton href="/projects/rockauto">View Project Showcase →</LinkButton>

                            <LinkButton href="https://capstone-rockauto.vercel.app/" external>
                            View Live Site →
                            </LinkButton>

                            <LinkButton href="https://github.com/LPhinney1/ITIS4390-capstone-rockauto" external>
                            View GitHub Repository →
                            </LinkButton>
                        </div>

                        <p
                            style={{
                                fontSize: "0.85rem",
                                color: "#718096",
                                marginTop: "0.75rem",
                                fontStyle: "italic",
                                lineHeight: "1.6",
                            }}
                        >
                            Note: This was a collaborative team project. Some features developed by teammates may be incomplete due
                            to time constraints. The product detail pages, shopping cart, checkout flow, and comparison tool
                            showcased in the Project Showcase represent my individual contributions and are fully functional within
                            the project scope. As this is an academic prototype, transactions are simulated and no actual purchases
                            or payments are processed.
                        </p>
                    </div>
                </div>

                {/* E-Commerce API */}
                <div id="ecommerce-api" style={cardStyle}>
                    <ProjectHeader title="E-Commerce REST API" meta="Backend Project | Solo, end to end | Apr–May 2026" />

                    <Lead>
                        A store&apos;s backend has to do more than return data. It has to enforce the business rules: who
                        can change what, what a customer was actually charged, and how much stock is really left. I scoped,
                        designed, built, documented, and deployed this API on my own, treating those rules as the
                        requirements and the documentation as part of the product.
                    </Lead>

                    <Figure
                        href="https://ecommerce-api-u7bn.onrender.com/api/docs/"
                        src="/ecommerce-api-docs.webp"
                        alt="Swagger documentation for the E-Commerce API showing auth and product endpoints"
                        caption="The interactive API documentation. Click the image to open the live docs."
                    />

                    <Snapshot
                        items={[
                            {
                                label: "Problem",
                                text: "Make an online store's data trustworthy: correct permissions, accurate order history, and stock counts that stay right.",
                            },
                            {
                                label: "My role",
                                text: "Sole owner: requirements, data model, architecture, build, documentation, and deployment.",
                            },
                            {
                                label: "Scope",
                                text: "Users, products, orders, and reviews: 17 endpoints with separate admin and customer permissions.",
                            },
                            {
                                label: "Outcome",
                                text: "Live on Render, with interactive docs anyone can use to try the API in the browser.",
                            },
                        ]}
                    />

                    <BulletSection
                        title="Product Decisions"
                        items={[
                            "Defined the business rules up front (who can see and change what, how pricing and stock behave) and built the API around them",
                            "Recorded each item's price at the moment of purchase, so a later price change never rewrites what a customer was charged",
                            "Gave customers control over their own orders and reviews only, while admins manage the catalog",
                            "Treated documentation as part of the deliverable: every endpoint is described and testable in the browser, so a front-end team or reviewer can use the API without reading the code",
                        ]}
                    />

                    <BulletSection
                        title="Technical Implementation"
                        items={[
                            "Designed and built 17 REST endpoints across users, products, orders, and reviews, documented with OpenAPI 3.0 and interactive Swagger UI",
                            "Implemented JWT authentication with bcrypt password hashing and two levels of authorization: role checks for admins and ownership checks so customers can only manage their own orders and reviews",
                            "Structured the code into route, controller, service, and repository layers so business rules stay independent of Express and the database",
                            "Modeled the data in PostgreSQL with Prisma, storing money as fixed-point decimals to avoid rounding errors",
                            "Kept inventory accurate by restoring stock in a single database transaction when an order is cancelled or deleted, guarded so simultaneous requests can't restock twice",
                        ]}
                    />

                    <TagSection
                        title="Technologies"
                        tags={["Node.js", "Express", "PostgreSQL", "Prisma ORM", "JWT", "bcrypt", "OpenAPI / Swagger", "Render"]}
                    />

                    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                        <LinkButton href="https://ecommerce-api-u7bn.onrender.com/api/docs/" external>
                            Try the Live API Docs →
                        </LinkButton>

                        <LinkButton href="https://github.com/jakebtlr/ecommerce-api" external>
                            View GitHub Repository →
                        </LinkButton>
                    </div>
                </div>
            </section>

            {/* Research */}
            <section
                id="research"
                style={{ marginBottom: "4rem", scrollMarginTop: "calc(var(--header-height, 78px) + 1rem)" }}
            >
                <h3 style={sectionTitleStyle}>Research</h3>

                <div style={cardStyle}>
                    <ProjectHeader
                        title="From Answers to Understanding: AI Interface Sense-Making Study"
                        meta="Human-Centered AI Research | UNC Charlotte | Jan–May 2026"
                    />

                    <Lead>
                        Students increasingly rely on AI chatbots for quick answers, which can encourage passive consumption
                        instead of real understanding. I ran this study like product discovery: framed the problem from the
                        research literature, designed a solution, defined how to measure it, tested it with users against
                        the tools students already use, and turned the findings into design recommendations.
                    </Lead>

                    <Figure
                        href="https://www.figma.com/make/sB5OL64shXXS05bK6zRNg2/AI-Chatbot-Interface-Prototype?t=iwiyPvE9nHmJzDVf-20&fullscreen=1"
                        src="/hcai-prototype.webp"
                        alt="AI study assistant prototype showing a response with a confidence badge, step-by-step reasoning, assumptions made, a confidence level bar, and a reflection prompt"
                        caption="The Study Assistant prototype. Click the image to open the interactive prototype."
                    />

                    <Snapshot
                        items={[
                            {
                                label: "Problem",
                                text: "AI chatbots make it easy for students to take answers without understanding or questioning them.",
                            },
                            {
                                label: "Question",
                                text: "Can interface design help students understand, appropriately trust, and critically evaluate AI answers?",
                            },
                            {
                                label: "Success measures",
                                text: "Perceived understanding, trust calibration, critical evaluation, and usability.",
                            },
                            {
                                label: "Deliverable",
                                text: "A tested prototype and an ACM-format paper with design recommendations for student-facing AI.",
                            },
                        ]}
                    />

                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>Sense-Making Features</SubHeading>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                gap: "1rem",
                            }}
                        >
                            {[
                                {
                                    title: "Step-by-Step Reasoning",
                                    text: "Breaks the answer into the chain of reasoning behind it so students can follow and check each step.",
                                },
                                {
                                    title: "Assumptions Made",
                                    text: "Surfaces how the AI interpreted the question, so students can spot when it misunderstood them.",
                                },
                                {
                                    title: "Confidence Level",
                                    text: "Shows how certain the answer is and why, helping students calibrate how much to trust it.",
                                },
                                {
                                    title: "Reflection Prompts",
                                    text: "Asks the student a question about the answer before they move on, encouraging active thinking.",
                                },
                            ].map((feature) => (
                                <div
                                    key={feature.title}
                                    style={{
                                        border: "1px solid #e1e8ed",
                                        borderRadius: "4px",
                                        padding: "1rem",
                                        backgroundColor: "#f8f9fa",
                                    }}
                                >
                                    <div style={{ fontWeight: "600", color: "#1a2332", marginBottom: "0.4rem" }}>
                                        {feature.title}
                                    </div>
                                    <div style={{ fontSize: "0.9rem", color: "#4a5568", lineHeight: "1.6" }}>
                                        {feature.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <BulletSection
                        title="Discovery & Approach"
                        items={[
                            "Grounded the problem in a 20-source literature review before designing anything",
                            "Defined success up front as four measures (perceived understanding, trust calibration, critical evaluation, and usability) so the solution could be judged on evidence",
                            "Chose a within-subjects comparison against the AI tools students already use, so every participant judged both experiences directly",
                            "Turned the findings into concrete design recommendations a product team could act on",
                        ]}
                    />

                    <BulletSection
                        title="Design & Research Execution"
                        items={[
                            "Designed a high-fidelity, interactive Figma prototype integrating the four sense-making features into an AI chatbot interface",
                            "Conducted the within-subjects user study and analyzed the results across all four measures",
                            "Wrote a full ACM-format research paper combining the literature review, study findings, and recommendations",
                        ]}
                    />

                    <TagSection
                        title="Methods & Tools"
                        tags={["Figma", "User Research", "Within-Subjects Study", "Usability Testing", "Literature Review", "ACM Research Paper"]}
                    />

                    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                        <LinkButton href="https://acrobat.adobe.com/id/urn:aaid:sc:US:40c53d62-2663-44fa-a8bc-ba8d5ddbb98b" external>
                            Read the Paper →
                        </LinkButton>

                        <LinkButton
                            href="https://www.figma.com/make/sB5OL64shXXS05bK6zRNg2/AI-Chatbot-Interface-Prototype?t=iwiyPvE9nHmJzDVf-20&fullscreen=1"
                            external
                        >
                            View Interactive Prototype →
                        </LinkButton>
                    </div>
                </div>
            </section>
        </main>
    </div>
  );
}
