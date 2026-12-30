# Devy Relliani | Portfolio critique and revision plan

30 December 2026 · Local revision `ffd8901` · Working assumption — recruiters for product QA and business analysis are the primary audience. Creative work is a second route for clients and evidence of communication and leadership.

## Browser review

[Phone](previews/audit-dec-390.png) · [Tablet](previews/audit-dec-768.png) · [Desktop](previews/audit-dec-1440.png)

The production build passed. In local Chromium with reduced motion, all five pages fit at widths of 320, 390, 768 and 1440 CSS pixels without horizontal page overflow. The three filters returned 2 creative, 2 product/data and 4 total projects. The CV responded with HTTP 200. These checks do not cover the live deployment, screen readers, animation performance or other browser engines.

| Viewport | First card starts | What the visitor sees |
|---|---|---|
| 390 × 844 | 1,015 px | The star occupies its own row. “Creative work” wraps after a stranded separator. The screen ends at another description of the disciplines. |
| 768 × 900 | 795 px | Navigation fits cleanly. Only the top of the covers appears. |
| 1440 × 900 | 827 px | The name dominates. The isolated star leaves a large open area on the right. Only 73 px of the covers appear. |

On mobile, place the star beside the greeting or use just the wordmark star. On desktop, try an annotated snippet of the featured project in the open space. Give the star a smaller supporting role. Put a descriptive title above the cover so a partial card still communicates something. Test whether a project title and useful detail fit within 844 px at 390 px width without shrinking the body text.

On the 390 px project pages, the first figure begins between 1,882 and 2,038 px down. The PLN report begins around 1,947 px. Move one useful detail directly under the summary and preserve the larger gallery for deeper reading.

## Editorial direction

Keep the cream paper, burgundy star, compact wordmark, serif greeting and direct CV access. They give Devy a recognizable identity. The most interesting experience is a few clicks deeper than it needs to be. The introduction, discipline list, work introduction, About and Experience all cover similar territory. Use that space to show a decision Devy made.

**What I want a visitor to remember** — Devy can read a requirement, test what might go wrong, and explain the result to a business team. Her reporting and creative leadership give that pitch credibility.

### First screen draft

> Hello, I’m Devy Relliani.<br>
> **Product QA & business analysis**<br>
> At Sampoerna, I turn requirements into test cases for two retail products and walk business teams through the results. At PLN, I built reports covering 39,349 EV charging transactions.
>
> **Explore my QA work** ↗　 **See all projects** ↓

Keep “My CV” in the header. Link the first action directly to the Sampoerna story. If creative clients are equally important, give “Creative work” its own visible link to the filtered grid. For creative applications, share the ITS page directly. Recheck the current internship dates before publishing.

### Suggested reading order

1. **Introduction** with a role and two examples. Move the ITS degree into About and remove the repeated list under Selected work.
2. **Featured work** with one larger story and two supporting projects. Until the QA sample is ready, give PLN the largest visual. It already has figures and original reports. With four projects, try showing all of them without filters. Keep filters if a visitor test shows they help.
3. **About** with the portrait and one specific observation about the connection between testing, reporting and leading creative reviews. Ask Devy for a real example. Avoid another job summary.
4. **Experience and education** as a concise timeline. Link the first three employers to their stories. Keep the CV download, scholarships and the robotics experience. Trim skills already visible in the cases.
5. **Contact** with email, copy action and LinkedIn. Keep the terminal as an optional discovery. Link to GitHub when there is a polished, public QA sample worth opening.

## Four project edits

### 1 · Sampoerna — make the testing judgment visible

The “2 / SIT / n8n” row mixes a count, a testing stage and a tool. A reader still has to guess what Devy personally delivered. Lead with “I wrote a B2C testing guide and ran integration demos for business and support teams.” Spell out System Integration Testing on first use. Move the workshop to a short sidebar.

**Proposed demonstration** — a fictional checkout example, visibly labeled as independent practice. Keep it separate from all employer claims. Use an invented rule such as “A discount applies once on orders of at least Rp100,000.” Show three rows for Rp99,999, exactly Rp100,000, and a repeated application. Explain why testing only a typical order would miss two risks. Include expected behavior and a short business-facing summary. Show actual results only after running a test. Never copy employer screens, requirements, tickets or customer data.

Use a static, readable table first. A small interactive version could let visitors choose an order value and predict eligibility, then reveal the expected result and rationale. This is the one interaction I would invest in after validating the content.

### 2 · PLN — make a report readable in seconds

Use “I built an executive report covering 39,349 EV charging transactions across 12 locations.” The November cover shows 32,126 while the headline uses December. The explanation is accurate but comes late. Lead with a legible crop of December alongside a plain-language takeaway, then offer both dated originals. Put each date next to its count. Never imply that Devy generated the revenue or that the difference between snapshots establishes growth.

Explain one verified reporting choice. What question did management have, which comparison helped, and what recommendation followed? If the decision is confidential, explain the chart choice and its limits. Keep meter-reading and transformer work distinct from EV reporting unless the connection can be documented.

### 3 · ITS — connect leadership to the visuals

Promote “Led 21 specialists across five platforms. Our audience grew 16.75% year over year.” Pair a team photo or planning example with a short account of one editorial decision. Separate “What I led” from “What I illustrated.” One 2024 greeting predates the lead role. Label it as earlier illustration work. Treat growth as a shared outcome.

### 4 · Team Liquid — fix the expectation gap

An illustration commission invites visitors to look at the illustration. The typographic cover and repeated deliverables do not fulfill that expectation. Show an approved original, or link to an authorized public campaign with clear credits. Otherwise keep a short commission credit in Experience and feature an existing ITS illustration with process sketches if available. Avoid inventing a replacement campaign.

## What the references change

| Reference | What to borrow |
|---|---|
| [Brittany Chiang](https://brittanychiang.com/) | A role and a specific promise immediately under the name. Use the same clarity with Devy’s own type and colors. |
| [Marie Cruz](https://www.testingwithmarie.com/) | A testing practitioner makes her work visible through teaching. A short public walkthrough of a fictional n8n workflow could build on Devy’s workshop experience. |
| [Dennis Snellenberg](https://dennissnellenberg.com/) | Recent work with compact contribution labels. Replace repeated “Read the overview” links with “See the test approach”, “Explore the reports” and “See how I led the team”. |
| [Shirley Wu](https://sxywu.github.io/) | Explicit responsibility credits on collaborative work. Apply to the ITS gallery and team outcomes. |
| [Data Sketches](https://www.datasketch.es/) | Put the making of the work beside the finished result. Annotate one PLN chart and explain why it was chosen. |
| [Example QA deliverables](https://github.com/mudassarbilal/qa-portfolio-samples) | Fictional samples can demonstrate documentation style without sharing client material. Create an original example. |
| [Nielsen Norman Group’s portfolio research](https://www.nngroup.com/articles/ux-design-portfolios/) | A survey of 204 UX hiring professionals supports explaining roles, problems, constraints and process. This is adjacent evidence for QA and analysis, with no guarantee of hiring outcomes. |

## Revision sequence

| Priority | Work | Completion check |
|---|---|---|
| First pass | Revise introduction, project titles, links and PLN date labels. Reduce Team Liquid to a credit if assets remain unavailable. | A first-time reader can name the target role and one specific example without opening the CV. |
| Second pass | Build the QA example and annotate a PLN report. Move the strongest evidence directly below each summary. | Each leading case shows one decision, one inspectable example and an accurate statement of ownership. |
| Third pass | Refine card hierarchy, mobile spacing and About. Add an ITS leadership example. | Review at phone and desktop widths. The first useful visual is easy to reach, chart labels are readable, and the next action is obvious. |
| Release | Test mobile navigation, keyboard, reduced motion, 200% zoom and narrow reflow, CV, contact and shared link previews. Check the deployed URL and metadata. | No clipped controls, unreachable links or broken downloads. Test real performance separately using [Core Web Vitals](https://web.dev/articles/vitals). |

**Quick usability test** — Show the first screen to five people for ten seconds, then hide it. Ask “What would you hire Devy for?” and “What detail do you remember?” Next ask them to find an example of her own work, explain her contribution and locate the CV. Aim for four of five to identify the intended role and one accurate example. This is a proposed acceptance test, not a measured result.
