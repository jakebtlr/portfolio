"use client";

import React, { useRef, useState } from "react";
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

// Keeps the problem / role / scope / outcome summary visible and folds the full case study away.
function CaseStudy({ id, children }) {
    const [open, setOpen] = useState(false);
    const buttonRef = useRef(null);

    const toggle = () => {
        const next = !open;
        setOpen(next);
        if (!next) buttonRef.current?.scrollIntoView({ block: "nearest" });
    };

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                onClick={toggle}
                aria-expanded={open}
                aria-controls={id}
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    width: "100%",
                    padding: "0.75rem 1rem",
                    marginBottom: "1.5rem",
                    backgroundColor: open ? "#f8f9fa" : "white",
                    color: "#1a2332",
                    border: "1px solid #d1d9e0",
                    borderRadius: "4px",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    scrollMarginTop: "calc(var(--header-height, 78px) + 1rem)",
                }}
            >
                {open ? "Hide full case study" : "Read the full case study"}
                <span aria-hidden="true" style={{ display: "inline-block", transform: open ? "rotate(180deg)" : "none" }}>
                    ▾
                </span>
            </button>
            <div id={id} hidden={!open}>
                {children}
            </div>
        </>
    );
}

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

function StatGrid({ stats }) {
    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                marginBottom: "1.5rem",
            }}
        >
            {stats.map((stat) => (
                <div
                    key={stat.label}
                    style={{
                        border: "1px solid #e1e8ed",
                        borderRadius: "4px",
                        padding: "1rem",
                        backgroundColor: "white",
                    }}
                >
                    <div style={{ fontSize: "1.75rem", fontWeight: 600, color: "#1a2332", lineHeight: 1.1 }}>
                        {stat.value}
                        {stat.unit && (
                            <span style={{ fontSize: "0.9rem", fontWeight: 500, color: "#718096" }}>{stat.unit}</span>
                        )}
                    </div>
                    <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#2c3e50", margin: "0.4rem 0 0.25rem" }}>
                        {stat.label}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#5a6c7d", lineHeight: "1.5" }}>{stat.note}</div>
                </div>
            ))}
        </div>
    );
}

function InsightMap({ rows }) {
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {rows.map((row) => (
                <div
                    key={row.feature}
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                        border: "1px solid #e1e8ed",
                        borderRadius: "4px",
                        overflow: "hidden",
                    }}
                >
                    <div style={{ padding: "0.9rem 1rem", backgroundColor: "#f8f9fa" }}>
                        <div style={insightLabelStyle}>What we found</div>
                        <div style={{ fontSize: "0.9rem", color: "#4a5568", lineHeight: "1.6" }}>{row.insight}</div>
                    </div>
                    <div style={{ padding: "0.9rem 1rem", backgroundColor: "white" }}>
                        <div style={insightLabelStyle}>What I built</div>
                        <div style={{ fontSize: "0.9rem", color: "#1a2332", lineHeight: "1.6" }}>{row.feature}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}

const insightLabelStyle = {
    fontSize: "0.75rem",
    fontWeight: 600,
    color: "#718096",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    marginBottom: "0.35rem",
};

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
                        RockAuto has a huge catalog and low prices, but a storefront that feels like it&apos;s from the early
                        2000s. When we started, it had a 1.8/5 rating on Trustpilot and roughly 18M monthly visits, so even small
                        usability gains matter at that scale. Our team researched why shoppers struggle and redesigned the
                        experience. I owned four of the core shopping flows (product detail, cart, checkout, and comparison)
                        from research through delivery, and built each one around a specific pain point we found.
                    </Lead>

                    <Snapshot
                        items={[
                            {
                                label: "Problem",
                                text: "A cluttered, outdated site where shoppers struggle to find the right part, can't tell options apart, and don't trust checkout.",
                            },
                            {
                                label: "My role",
                                text: "Owner of 4 core shopping flows, covering research, specs, UX design, and front-end build.",
                            },
                            {
                                label: "Scope",
                                text: "Product detail, cart, 3-step checkout, and side-by-side comparison, delivered in a 3-sprint build within a 14-week project.",
                            },
                            {
                                label: "Outcome",
                                text: "All 4 flows shipped working, with sub-second page loads, and were demoed live to faculty and peers.",
                            },
                        ]}
                    />

                    <CaseStudy id="details-rockauto">
                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>Research Highlights</SubHeading>
                        <StatGrid
                            stats={[
                                {
                                    value: "10",
                                    label: "User interviews",
                                    note: "Watched people find and buy a part on RockAuto, plus a public survey of 28 shoppers.",
                                },
                                {
                                    value: "17",
                                    unit: " of 28",
                                    label: "Said it was too cluttered",
                                    note: "Half of survey respondents also called the design unappealing.",
                                },
                                {
                                    value: "20",
                                    unit: " of 28",
                                    label: "Judge a site by its look",
                                    note: "Said a website's appearance changes how they feel about it, so the dated design was costing trust.",
                                },
                                {
                                    value: "3",
                                    label: "Competitors analyzed",
                                    note: "AutoZone, Advance Auto Parts, and O'Reilly all offered saved vehicles and VIN lookup. RockAuto offered neither.",
                                },
                            ]}
                        />
                    </div>

                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>Who We Designed For</SubHeading>
                        <Snapshot
                            items={[
                                {
                                    label: "DIY Daniel · beginner",
                                    text: "Does occasional repairs to save money. Finds the catalog confusing: “I could see it being confusing for someone who doesn't know car stuff.”",
                                },
                                {
                                    label: "Mechanic Melissa · power user",
                                    text: "Buys parts monthly and knows the site well, but wants faster ways to comb through options and keep her vehicle saved.",
                                },
                                {
                                    label: "Simple Part Steve · occasional buyer",
                                    text: "Just wants the right part to keep his car running. Liked the selection, “but I didn't like the design or how the information was organized.”",
                                },
                            ]}
                        />
                    </div>

                    <BulletSection
                        title="How We Decided What to Build"
                        items={[
                            "Set a guiding principle from the research: modernize the site without losing the speed and simplicity its loyal users depend on",
                            "Turned research findings into 8 How Might We questions, then used Crazy 8s, storyboards, and user flows to generate concepts",
                            "Scored 5 concepts on a weighted matrix (user impact 40%, feasibility 30%, scope fit 20%, differentiation 10%). Part comparison ranked second at 4.3/5, behind the home page redesign",
                            "Prioritized with MoSCoW: search, product pages, and cart & checkout were Must Haves, comparison and saved vehicles were Should Haves, and ideas like an interactive car diagram were explicitly out of scope",
                            "Designed for a vehicle-first information architecture and defined error states up front, such as prompting users to add at least two parts before comparing",
                        ]}
                    />

                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>From Insight to Feature</SubHeading>
                        <p style={{ fontSize: "0.85rem", color: "#718096", margin: "0 0 0.75rem 0" }}>
                            We mapped the shopping journey in five stages. These are the pain points behind the flows I owned.
                        </p>
                        <InsightMap
                            rows={[
                                {
                                    insight: "Shoppers felt anxious about fit and quality, faced with duplicate listings, vague brand tiers, and tiny images.",
                                    feature: "Comparison tool: specs and price side by side, so shoppers can weigh options without opening tabs.",
                                },
                                {
                                    insight: "Product pages hid what matters. Shoppers couldn't see the part until they scrolled all the way down.",
                                    feature: "Product detail page: fit, price, and availability up front, with large imagery and similar parts.",
                                },
                                {
                                    insight: "Checkout felt suspicious. “The checkout with multiple warehouses is clunky,” and users didn't feel safe entering card details.",
                                    feature: "3-step checkout: full cost visible on every step, clear security messaging, and fewer fields per step.",
                                },
                                {
                                    insight: "After ordering, there was little communication or tracking.",
                                    feature: "Order confirmation: an order timeline, itemized receipt, and clear next steps.",
                                },
                            ]}
                        />
                    </div>

                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>Validation & Iteration</SubHeading>
                        <p style={{ fontSize: "0.85rem", color: "#718096", margin: "0 0 0.75rem 0" }}>
                            We tested at every stage, from rough wireframes to the working build, and fixed what each round found
                            before moving on.
                        </p>
                        <Snapshot
                            items={[
                                {
                                    label: "Round 1 · Wireframes · 8 users",
                                    text: "Cart and checkout felt clear to 7 of 8. But 7 of 8 couldn't find where to save their vehicle, and pages lacked labels.",
                                },
                                {
                                    label: "Round 2 · Hi-fi prototype · 6 users",
                                    text: "95% task completion and 100% completed checkout. Adding a third part to compare was the top remaining issue.",
                                },
                                {
                                    label: "Round 3 · Working build",
                                    text: "Testers found a part, added it to the cart, and checked out in the working app. They expected a confirmation after adding to cart.",
                                },
                            ]}
                        />
                        <p style={{ fontSize: "0.85rem", color: "#718096", margin: "0 0 0.75rem 0" }}>
                            Round 2 in detail: think-aloud testing of the high-fidelity prototype, before development began.
                        </p>
                        <StatGrid
                            stats={[
                                {
                                    value: "95%",
                                    label: "Average task completion",
                                    note: "Across four tasks: find and compare parts, save a vehicle, check out, and use advanced search.",
                                },
                                {
                                    value: "100%",
                                    label: "Completed checkout",
                                    note: "Rated 1.4 out of 5 on difficulty. “That looks really good. This could be a real website.”",
                                },
                                {
                                    value: "5",
                                    unit: " of 6",
                                    label: "Struggled with compare",
                                    note: "Adding a third part was hidden below the fold. This was the top issue on our priority matrix.",
                                },
                                {
                                    value: "<2.5",
                                    unit: " min",
                                    label: "Average time per task",
                                    note: "Averages ranged from 1:24 to 2:09, with difficulty ratings between 1.4 and 2.2 out of 5.",
                                },
                            ]}
                        />
                    </div>

                    <BulletSection
                        title="What Testing Changed"
                        items={[
                            "Ranked issues from both prototype rounds on a severity × frequency priority matrix so fixes went to what hurt the most users first",
                            "Round 1: moved saved vehicles out of the cart into a “My Garage” reached from the account menu and sign-up, and added Add to Cart and Compare buttons to search results after a tester asked, “Where do I go from the search bar to the cart?”",
                            "Round 2: added a “View More” cue and a “Browse to add more products” prompt so users find the third comparison slot, plus hover tooltips on unclear icons",
                            "Rounds 2 and 3: added confirmation messages after key actions like saving a vehicle or adding to cart, since users kept asking “Did that actually save?”",
                        ]}
                    />

                    <BulletSection
                        title="Product & Delivery"
                        items={[
                            "Interviewed users and helped synthesize the research into personas, a journey map, and How Might We questions that set the design direction",
                            "Defined success metrics before building: cut clicks-to-part by 50%, raise conversion from 1–1.5% to 3–4%, lower cart abandonment by 20–30%, and lift satisfaction from 3.0 to 4.2+ out of 5",
                            "Handed off to development with a design system (color, type, and spacing tokens, 15 components with defined states, and WCAG 4.5:1 text contrast) plus a scoped MVP and later enhancement phases",
                            "Delivered on a 3-sprint roadmap with a risk register, a staging branch with peer review for larger changes, and a shared definition of done. Cart and checkout were working against the PostgreSQL API by Sprint 2, and comparison followed in Sprint 3",
                            "Presented and live-demoed the final product to faculty and peers, explaining the design decisions and technical tradeoffs behind it",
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

                    <BulletSection
                        title="Retrospective"
                        items={[
                            "Research changed our scope: we expected a visual refresh, but testing showed unclear icons, pages that behaved differently than users expected, and search that returned far too many results, so we redesigned the flows themselves",
                            "Workload concentrated on the members strongest in each area, and meeting times were hard to find. Next time I'd set a fixed weekly check-in and spread ownership more evenly from the first sprint",
                        ]}
                    />

                    <TagSection
                        title="Technologies"
                        tags={["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Node.js"]}
                    />
                    </CaseStudy>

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

                    <CaseStudy id="details-ecommerce">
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
                    </CaseStudy>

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
                                text: "Perceived understanding, critical evaluation, trust calibration, engagement, and usability.",
                            },
                            {
                                label: "Outcome",
                                text: "Understanding rated 4.1/5, and most participants preferred the prototype for learning, without finding it cluttered.",
                            },
                        ]}
                    />

                    <CaseStudy id="details-research">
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

                    <div style={{ marginBottom: "1.5rem" }}>
                        <SubHeading>Key Results</SubHeading>
                        <p style={{ fontSize: "0.85rem", color: "#718096", margin: "0 0 0.75rem 0" }}>
                            Mean ratings on a 1–5 agreement scale, where 3 is neutral.
                        </p>
                        <StatGrid
                            stats={[
                                {
                                    value: "4.1",
                                    unit: " / 5",
                                    label: "Perceived understanding",
                                    note: "Participants felt they understood the answer and could explain its reasoning. These were the highest-rated items.",
                                },
                                {
                                    value: "3.7",
                                    unit: " / 5",
                                    label: "Engagement",
                                    note: "Participants spent more time thinking about the answer than they would with a standard AI tool.",
                                },
                                {
                                    value: "3.9",
                                    unit: " / 5",
                                    label: "Ease of use",
                                    note: "The four added features were easy to use.",
                                },
                                {
                                    value: "2.4",
                                    unit: " / 5",
                                    label: "Felt cluttered",
                                    note: "Lower is better. The worry that four new features would overwhelm users mostly did not happen.",
                                },
                            ]}
                        />
                    </div>

                    <BulletSection
                        title="What I Learned"
                        items={[
                            "Most participants preferred the prototype over their usual AI tool for tasks where they genuinely need to understand something",
                            "Only a minority felt more confident in the prototype's accuracy, even though they rated it higher on understanding. That is the intended result: the confidence indicator encouraged healthy skepticism instead of moving blind trust to a new tool",
                            "Step-by-step reasoning was the feature participants found most useful, followed by reflection prompts and explicit assumptions, which makes it the clearest candidate to prioritize",
                            "The weakest result was willingness to question or verify the answer (3.1 / 5, just above neutral), so visible reasoning alone does not make students check the answer",
                            "One participant found the assumptions panel useful only for some questions, which points to features that adapt to the question rather than always showing all four",
                        ]}
                    />

                    <BulletSection
                        title="Discovery & Approach"
                        items={[
                            "Grounded the problem in a 20-source literature review before designing anything, and tied each feature to prior research",
                            "Defined success up front as five measures (perceived understanding, critical evaluation, trust calibration, engagement, and usability) so the solution could be judged on evidence",
                            "Kept the prototype in a familiar chatbot layout so the study measured the new features, not an unfamiliar interface",
                            "Ran a within-subjects A/B comparison against each participant's own AI tool, using the same complex, multi-cause question in both",
                            "Turned the findings into design recommendations a product team could act on, plus guidance for schools choosing which AI tools to endorse",
                        ]}
                    />

                    <BulletSection
                        title="Design & Research Execution"
                        items={[
                            "Designed a high-fidelity, interactive Figma prototype with a confidence label, collapsible reasoning, assumptions, and confidence panels, and a reflection prompt",
                            "Wrote the post-task survey, ran the study, and analyzed the results across all five measures, including open-ended feedback",
                            "Wrote a full ACM-format research paper covering the literature review, prototype, findings, and recommendations",
                        ]}
                    />

                    <BulletSection
                        title="Limitations & Next Iteration"
                        items={[
                            "The prototype used a scripted response, so the next step is a live, LLM-powered version tested with real AI output",
                            "Every participant saw the standard tool first, so a follow-up should counterbalance the order to rule out order effects",
                            "All four features were shown together, so isolating each one would show which features drive the improvement",
                            "A longer study would show whether the benefits last after the novelty wears off",
                        ]}
                    />

                    <TagSection
                        title="Methods & Tools"
                        tags={["Figma", "User Research", "Within-Subjects Study", "Usability Testing", "Literature Review", "ACM Research Paper"]}
                    />
                    </CaseStudy>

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
