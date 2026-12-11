# Employer-facing portfolio audit

Report date: November 16, 2026. Site: [zackarybrown.net](https://zackarybrown.net/). Target audience: recruiters, hiring managers, and engineers evaluating frontend candidates.

## Assessment

The portfolio has a coherent visual identity, credible project material, a clear frontend focus, and substantially more substance than an empty tutorial portfolio. Its largest weakness is the reliability of the evidence presented to an employer. Several important links lead to inaccessible, unrelated, or unfinished destinations. Some descriptions claim integrations or client experience that the linked public implementation does not support. Those inconsistencies can outweigh attractive UI because they make the reader question other claims.

I would repair those issues before using this version as the main destination in applications. A full visual redesign is unnecessary. Correct the proof, shorten the route to it, and replace repeated self-description with specific decisions and results.

The finance repository supplied during this audit changes the interpretation of one important finding: the intended [PersoanlAccountant](https://github.com/zackaryzbrown/PersoanlAccountant) repository does contain a Next.js/TypeScript application. The current portfolio and résumé link to the older Python repository instead. This is an incorrect-link finding, not evidence that the intended application does not exist.

## What was checked

| Area | Coverage |
| --- | --- |
| Public pages | Home, About, Projects, Resume, Contact, all 15 project detail pages, and invalid routes |
| Responsive layout | Seven representative pages at 320, 390, 768, 1024, 1280, and 1440 pixels: 42 layout checks |
| Visual review | Eight saved full-page desktop/mobile screenshots |
| Accessibility | Fourteen axe scans across seven pages at desktop/mobile widths; keyboard testing of the mobile menu; reduced-motion checks |
| Links | Public HTTP checks for portfolio routes, project live links, source links, selected social links, and the résumé |
| Media | 109 unique transformed project-image URLs |
| Source | Local route, component, content, style, build, test, and dependency configuration; public README/repository spot checks |
| Local verification | `npm test`: four tests passed. `npm run build`: passed |
| Contact form | Configured API request confirmed; failure response intercepted and simulated without delivering a message |

Evidence is saved in [the evidence directory](evidence-2026-11-16/), including [browser results](evidence-2026-11-16/browser-checks.json), [link results](evidence-2026-11-16/link-checks.json), [media results](evidence-2026-11-16/media-checks.json), and [dependency advisory output](evidence-2026-11-16/npm-audit.json).

Important limits: the actual résumé document was inaccessible behind Google sign-in, so its wording, PDF layout, and extraction quality could not be audited. No production account was created, payment attempted, privileged project workflow exercised, or real contact message sent. Contrast checks were often inconclusive because of layered backgrounds. Dependency advisories were inventoried, not validated as exploitable vulnerabilities. Browser timing came from a remote, cached environment and is not a mobile performance benchmark. This was an employer-facing portfolio audit, not an exhaustive security assessment of every linked application.

## Strengths worth preserving

- The frontend role and Denver location are immediately clear. Contact methods are easy to find.
- The orange, charcoal, and warm-white palette, typography, button language, and card styling form a consistent visual system.
- The project imagery shows recognizable products and distinct client brands. The site does not rely exclusively on generic icons or technology logos.
- The corrected finance repository provides a substantial TypeScript product example, including data-heavy UI and application structure.
- JustMalikBeats has a public repository with a useful project-specific README, screenshots, setup instructions, and product context.
- Cute Pet Showdown has public application source with meaningful product flows. Its source structure supports presenting it as a substantial application example, although this audit did not validate every privileged flow.
- The automotive/training background can support a credible story about troubleshooting and teamwork. It should remain concise and factual.
- All 15 normal project detail routes rendered their expected titles. The main pages did not show application exceptions during normal navigation checks.
- All 109 checked project-image URLs returned HTTP 200. An image being initially unloaded below the fold was not treated as broken.
- Most checked layouts avoided horizontal overflow. The homepage hero had only a small transformed-card protrusion at narrow widths.
- Forms have visible labels, direct-email alternatives, a submission state, and an announced error status. The simulated failure preserved a useful email fallback.
- Project filters changed the displayed collections and their pressed state correctly.
- Reduced-motion mode eventually displayed every headline word and hid the ambient pointer glow.
- The local build and existing tests pass. The build uses route splitting and the image URLs request automatic format/quality transformations.

## Fix order

| Priority | Meaning | First work |
| --- | --- | --- |
| P0 | Blocks a basic hiring action | Make the résumé available without sign-in |
| P1 | Can undermine trust or access to evidence | Correct source links, resolve the unfinished résumé destination, distinguish demos from client work, correct unsupported feature claims, fix route HTTP statuses |
| P2 | Weakens evaluation, usability, or the quality of the story | Write real case studies, move projects upward, simplify the résumé, repair menu keyboard behavior, improve metadata |
| P3 | Polish or less common edge cases | Copy consistency, repository presentation, background effects, secondary project curation, invalid-ID handling |

## Findings: access, accuracy, and trust

### 01 — P0: The résumé document requires Google sign-in

**Confirmed.** The shared Drive URL redirected to Google account sign-in in both an anonymous scrape and an independent HTTP check. The same destination powers the prominent résumé actions throughout the site. An employer should not need an account or an access request to obtain the résumé.

**Employer consequence:** the most familiar next step after reviewing a portfolio can fail. A reviewer may leave without retrieving the document.

**Fix:** provide a stable, anonymously accessible PDF, preferably on the portfolio domain. Check it in a signed-out/private browser. Keep the HTML résumé as a separate option. Ensure the document and HTML page agree.

Source: [SiteContent.js](../../src/Utils/SiteContent.js), `RESUME_LINK`; [current document destination](https://drive.google.com/file/d/1kkvc8CpPhsCAmPWMNQBovybQLpii8imD/view?usp=drive_link).

### 02 — P1: The finance application links to the wrong repository

**Confirmed, with the user's correction incorporated.** The portfolio project and résumé point to [PersonalFinance](https://github.com/zackaryzbrown/PersonalFinance). Its public main branch contains a Python application, README, categories, and sample transactions. The intended [PersoanlAccountant](https://github.com/zackaryzbrown/PersoanlAccountant) repository is public and contains the Next.js, TypeScript, Prisma, and PostgreSQL application described in the portfolio.

**Employer consequence:** the currently linked evidence appears to contradict the advertised stack. Without the correct URL, a reviewer cannot know this is a stale link.

**Fix:** replace the finance project's `codeLink` in `Items.js` and its résumé `href` in `ResumeData.js` with the supplied repository. This audit has not modified those application files. Optionally clean up the repository-name spelling later, preserving redirects and updating every reference.

Source: [Items.js](../../src/Utils/Items.js), line 171; [ResumeData.js](../../src/Utils/ResumeData.js), line 79.

### 03 — P1: The lead project's Source Code link returns 404

**Confirmed for an anonymous visitor.** [MHKWebsite](https://github.com/zackaryzbrown/MHKWebsite) returned HTTP 404. It may be private, renamed, or unavailable; this audit cannot distinguish those causes. MHKTraining is the lead case study and appears repeatedly on the homepage and archive.

**Employer consequence:** your most heavily promoted example immediately offers a source link the reviewer cannot use.

**Fix:** link to the correct public repository, publish an appropriate sanitized example, or remove the source action and explain that the source is private. An honest private-source label is stronger than a broken public-source promise.

Source: [Items.js](../../src/Utils/Items.js), project 2.

### 04 — P1: The newest résumé client destination is a Coming Soon page

**Confirmed.** [A Child's Perspective](https://achildsperspective.com/) returned a Squarespace parking/Coming Soon page, with `noindex` metadata. It is the first project under featured résumé experience and is described with completed implementation/improvement language. It has no inspectable case study in the archive.

**Employer consequence:** the first recent experience example provides no visible evidence of the described work.

**Fix:** if it is in progress, say so clearly and link to approved preview material or an honest in-progress case study. If work has shipped elsewhere, use that destination. Do not infer that a project is complete from a date marked Present.

Source: [ResumeData.js](../../src/Utils/ResumeData.js), lines 36–46; archive readiness logic in [Project/index.js](../../src/pages/Project/index.js).

### 05 — P1: The client-work category mixes paid/client work with at least one explicit fictional demo

**Confirmed for Floor Hosting; other demo-branded entries require classification review.** The archive advertises 10 client builds. The [Floor Hosting README](https://github.com/zackaryzbrown/floor-hosting#readme) explicitly identifies a fictional frontend demonstration made for a take-home assignment. It is nevertheless marked Client work. Other entries have demo repository/deployment names, which are a reason to verify classification, not proof that no client relationship exists.

**Employer consequence:** a headline count can look inflated when a reviewer follows the source link.

**Fix:** store project relationship explicitly: client commission, volunteer/community project, personal product, fictional concept, or assessment. Calculate counts from those facts. A live deployment is not the same as a production client launch.

Source: [Items.js](../../src/Utils/Items.js), project 12; [projectPresentation.js](../../src/Utils/projectPresentation.js), category-to-label mapping; archive counts in [Project/index.js](../../src/pages/Project/index.js).

### 06 — P1: Some integration claims exceed the linked implementation

**Confirmed in the inspected public components; remaining claims need a factual reconciliation.** Mobile Detailing advertises a Google Maps API integration and an SMS API integration. Its linked `service-area-section.tsx` renders a city list; the inspected booking component changes local UI steps, and texting is exposed through `sms:` links. Those are useful UI features, but they do not demonstrate server-side SMS delivery or a map API integration. The linked Zekie booking component also advances to a confirmation screen locally while promising later confirmation. The dental demo's handler displays a sent state without a delivery request.

**Employer consequence:** an engineer opening the source can distinguish a UI prototype from a working integration quickly. Claiming the latter for the former is a serious credibility risk.

**Fix:** describe exactly what is implemented. For example, use multi-step booking prototype or device SMS link when those are the actual behaviors. Only claim API integration when the linked implementation contains it and the demo context explains its status. Mark simulated confirmations as demos in the demo itself.

Sources: [Mobile Detailing claim](../../src/Utils/Items.js), project 9; [booking component](https://github.com/zackaryzbrown/Mobile-Details/blob/main/src/app/components/booking-modal.tsx); [service area component](https://github.com/zackaryzbrown/Mobile-Details/blob/main/src/app/components/service-area-section.tsx); [Zekie booking component](https://github.com/zackaryzbrown/Zekie-Detailing/blob/main/src/app/components/BookingModule.tsx); [dental handler](https://github.com/zackaryzbrown/Dental-Demo/blob/main/js/main.js).

### 07 — P2: Other feature claims and absolute quality claims need reconciliation

**Confirmed mismatch in the inspected Futons material; other claims unverified.** The Futons portfolio entry lists account registration and reviews, while the public repository documents a static band site. The inspected public HTML pages contained no account/review implementation. North Peak Dental makes an absolute WCAG 2.1 AA compliance claim without presenting an audit artifact. Several descriptions assert high conversion or performance without measurements.

**Employer consequence:** stale feature lists and unsupported absolutes make the content feel unreviewed.

**Fix:** remove stale features, distinguish future scope from delivered behavior, and replace broad quality claims with the checks actually performed. If compliance is asserted, be prepared to substantiate the scope and manual validation. Do not invent conversion improvements or scores.

Sources: [Items.js](../../src/Utils/Items.js), projects 3, 9, and 10; [The Futons repository](https://github.com/zackaryzbrown/TheFutons).

### 08 — P2: Résumé links labeled case study lead to websites or repositories

**Confirmed.** The résumé uses the same case-study wording for client homepages and the finance source repository. None of those labels tells the reader what will actually open.

**Employer consequence:** the page promises an explanation of your work but often sends the reader into the product, or into code, without that explanation.

**Fix:** use View website, View source, or Read case study according to the destination. Point true case-study links at the portfolio narrative. Retain separate product/source actions.

Source: [ResumeData.js](../../src/Utils/ResumeData.js), `ctaLabel` values; [Resume/index.js](../../src/pages/Resume/index.js).

### 09 — P2: Pong links to the finance repository

**Confirmed.** Pong's source action points at `PersonalFinance`, which contains the Python finance app rather than a Pong implementation.

**Employer consequence:** another obvious copy/paste error reinforces doubts created by other incorrect links.

**Fix:** supply the real Pong repository or remove the source action. For a frontend-focused portfolio, consider moving this beginner exercise into a small secondary archive.

Source: [Items.js](../../src/Utils/Items.js), project 5, line 190.

### 10 — P1: Every checked valid non-home route returns HTTP 404

**Confirmed.** Home returned HTTP 200. About, Resume, Contact, Projects, and all 15 project detail URLs returned HTTP 404 on direct requests, generally after a trailing-slash redirect. Their React content still rendered. Response headers identified Amazon S3 behind CloudFront.

**Employer consequence:** people can see content in a JavaScript browser while crawlers, link tools, and application preview systems receive a missing-page response. Direct sharing and reload behavior are part of frontend delivery quality.

**Fix:** configure the actual host to serve known application routes with a successful response. The Netlify-style `public/_redirects` file does not demonstrate that the current S3/CloudFront deployment has equivalent routing configured. Preserve meaningful handling of genuinely missing routes. Verify with a direct GET as well as client-side navigation.

Evidence: [link checks](evidence-2026-11-16/link-checks.json); local [hosting build config](../../amplify.yml) and [redirect file](../../public/_redirects).

## Findings: hiring content and case studies

### 11 — P2: The case-study narrative is generated from categories and keywords

**Confirmed in source.** Role and problem statements depend on broad project category, while decision statements are selected by feature/technology keywords. The outcome is often merely that a live link exists. Different projects therefore receive interchangeable explanations.

**Employer consequence:** the pages establish that a product exists, but provide little evidence of your judgment, ownership, or ability to explain engineering tradeoffs.

**Fix:** author project-specific problem, role, constraints, decisions, evidence, outcome, and next steps. Keep a shared layout; store the actual narrative per project. Do not generate engineering decisions from whether a feature list contains words such as login or dashboard.

Source: [ProjectDetails/index.js](../../src/components/molecules/ProjectDetails/index.js), `getRoleSummary`, `getProblemGoal`, `getDecisionPoints`, and `getOutcomeStatus`.

### 12 — P2: Important reasoning appears after long screenshot galleries

**Confirmed visually and in source order.** MHKTraining places seven screens before its overview/role/problem narrative. North Peak Dental renders 17 gallery images and GreenScape Pro 16. Mobile and tablet layouts make these galleries especially long.

**Employer consequence:** the reader must scroll through product images before learning what you contributed or why it matters.

**Fix:** lead with a concise problem/role/decision/result summary, then show two or three annotated screens supporting those points. Put the full gallery behind an optional expansion. Add useful captions and an enlargement path for dense UI.

Source: [ProjectDetails/index.js](../../src/components/molecules/ProjectDetails/index.js), gallery preceding `project-detail-case-grid`; [MHK screenshot](evidence-2026-11-16/mhk-desktop.png).

### 13 — P2: Outcomes are largely assertions rather than inspectable results

**Confirmed content gap.** Production, responsive, accessible, clean, and performance-conscious recur throughout the portfolio, but the featured narratives do not show a before/after, a concrete user task that improved, an observed result, or a clearly bounded validation record.

**Employer consequence:** there is little basis for comparing your contribution with another candidate's.

**Fix:** add only evidence you actually have: a dated lab run with conditions, a specific keyboard check, a before/after navigation example, a client-approved observation, or a demonstrated reduction in steps. If there are no analytics, say what you validated rather than manufacturing a business metric.

### 14 — P2: Ownership, collaboration, and scope remain vague

**Confirmed content gap.** The site repeatedly says you built or delivered products but usually omits team size, personal ownership, starting point, project duration, inherited code, client constraints, and the parts outside your scope.

**Employer consequence:** reviewers cannot tell whether they are seeing independent engineering work, team contributions, an assessment, or customization of an existing foundation.

**Fix:** add a compact facts row to each main case study: relationship, dates, role, team, owned areas, and current status. Explain one decision you made and one tradeoff you accepted.

### 15 — P2: The homepage delays the strongest evidence

**Measured.** At 1440 pixels, Featured Projects begins around document Y=1,597. At 390 pixels, it begins around Y=2,842. The desktop homepage is about 5,964 pixels tall and mobile about 10,237. A project preview is present in the hero, but the substantive featured-work section follows four proof claims and three more general capability cards.

**Employer consequence:** the page asks the reader to absorb repeated claims before evaluating the work that could substantiate them.

**Fix:** move selected projects immediately after a shorter hero. Merge or remove most of the proof strip and What I bring cards. Keep one concise working-style section after the evidence.

Evidence: [section measurements](evidence-2026-11-16/browser-checks.json); [desktop home](evidence-2026-11-16/home-desktop.png); [mobile home](evidence-2026-11-16/home-mobile.png).

### 16 — P2: The portfolio reads as a full inventory instead of a curated argument

**Design judgment.** Fifteen projects span commerce, training, finance, personal gifting, games, and multiple service-business concepts. The archive is approximately 9,266 pixels at 1440 width and 16,218 at 390 width; it grows further at some tablet widths because cards remain in a long single column.

**Employer consequence:** weaker or less relevant projects dilute the strongest engineering evidence and create more opportunities to encounter a stale link or overstated claim.

**Fix:** feature three strong examples, retain four to six supporting projects, and put the rest in an optional archive. For frontend application roles, a good starting trio is JustMalikBeats, the correctly linked finance app, and Cute Pet Showdown. MHKTraining can remain prominent when source/demo access and its case study are addressed.

### 17 — P2: Repeated self-evaluation makes the copy feel generic

**Editorial judgment supported by repeated content.** Labels about recruiter priority and positioning explain how the portfolio is arranged rather than the work itself. Descriptions frequently conclude by praising the expertise they demonstrate. Defensive phrases about being more than demos/coursework are especially awkward while demos are mixed into client work. About repeats the same collaboration principles twice.

**Employer consequence:** the wording can feel like template copy and consumes space without adding evidence.

**Fix:** remove evaluation language and narrate concrete work in plain sentences. Replace the hero with a more specific statement if desired: “I build React and TypeScript applications for small businesses and personal products.” Follow it with named examples. Use a natural sentence about hobbies; it need not justify them as an engineering discipline.

Sources: [About/index.js](../../src/pages/About/index.js); [SiteContent.js](../../src/Utils/SiteContent.js); [Project/index.js](../../src/pages/Project/index.js); [Resume/index.js](../../src/pages/Resume/index.js).

### 18 — P2: Technology badges sometimes inflate or obscure the actual stack

**Confirmed.** React, React DOM, React Hooks, and React Icons are presented as separate technology proof points, while a technology count is promoted in project summaries. Some lists contain inconsistent capitalization and `shader/ui`, which should be verified against the actual library name. About's foundation bucket omits TypeScript despite the prominent TypeScript positioning elsewhere.

**Employer consequence:** counting React's routine ecosystem pieces separately can look like padding. Dense badges make it harder to spot the skills that matter.

**Fix:** foreground three to five meaningful stack choices. Move minor libraries to implementation details, drop technology counts, normalize names, and make skill statements consistent across pages. The portfolio itself being written in JavaScript is not inherently a problem; the TypeScript example simply needs to be easy to inspect.

### 19 — P2: Testimonials lack the context that would make them stronger evidence

**Confirmed content gap.** The quotes include names and broad roles but not project association, relationship, date, or an optional public attribution link. Their authenticity was not independently assessed.

**Employer consequence:** praise carries less weight when the reader cannot connect it to a concrete working relationship.

**Fix:** with the person's permission, add the relevant project, relationship, and date, plus a public profile/business link if appropriate. Preserve the approved wording. Two well-contextualized quotes are enough.

Source: [Reviews.js](../../src/Utils/Reviews.js).

### 20 — P2: The résumé's experience structure blurs employment and independent projects

**Confirmed structure.** My Personal Accountant appears inside the ZBWebSolutions group even though it is labeled personal and begins before the stated company start. The labels help, but the grouping still makes attribution less clear. The surrounding explanatory paragraphs repeat positioning rather than accomplishments.

**Employer consequence:** recruiters may have to reconstruct which work was employment/client delivery and which was independent practice.

**Fix:** separate professional/client experience from selected personal projects. Keep Founder & Frontend Developer if accurate; explain the business's actual scope through projects and responsibilities. Preserve truthful dates and clearly mark the degree as in progress. If study and work availability could be ambiguous, state your actual availability plainly.

Source: [ResumeData.js](../../src/Utils/ResumeData.js); [Resume/index.js](../../src/pages/Resume/index.js).

### 21 — P3: Supporting background consumes more space than its hiring value warrants

**Editorial judgment.** The résumé devotes substantial sidebar space to a 2017 robotics competition and loosely dated networking exposure. Those can be useful human context, but they are less relevant than recent application work. The automotive role is relevant professional history, although its single bullet is broad.

**Fix:** keep the automotive role and identify concrete training/troubleshooting responsibilities if you can support them. Condense older robotics/networking material to one or two lines, or put it on About. Do not hide the career transition or imply a completed degree.

### 22 — P3: Secondary personal projects need deliberate employer-facing presentation

**Editorial judgment.** Two casino-themed training/simulation projects can be interpreted as probability/interaction experiments, but they do not need prime placement for frontend product jobs. Keepsake Deck's linked README is explicitly a personal romantic gift and names its recipient. The source's current stack is also richer than the simplified portfolio metadata suggests.

**Fix:** keep these in an optional labs/personal section if you want them represented. Emphasize the actual interaction or state-management problem. For the gift app, consider a sanitized demonstration and project-specific technical explanation so a reviewer does not need to browse personal relationship content. These project themes are not evidence of poor character or poor engineering.

## Findings: visual design and usability

### 23 — P2: The desktop résumé is visually unbalanced and expensive to scan

**Confirmed visually.** The sidebar extends far below the main experience column, leaving a large unused area. The hero uses substantial space for a portrait, repeated summary, and a separate positioning panel before the experience begins. Mobile stacks all of it into a page approximately 8,283 pixels tall at 390 width.

**Employer consequence:** the page feels closer to a second portfolio landing page than a quick résumé review.

**Fix:** lead with a compact identity/contact block and recent experience. Reduce the positioning panel, simplify badges, and move old supporting material out of the long sidebar. Rebalance the grid or use one main reading column. Give the PDF a separate, restrained document layout.

Evidence: [desktop résumé](evidence-2026-11-16/resume-desktop.png); [mobile résumé](evidence-2026-11-16/resume-mobile.png).

### 24 — P2: The homepage's desktop profile rail duplicates the hero and leaves a long empty gutter

**Design judgment.** The rail repeats name, role, summary, availability, and links already present elsewhere. Below it, the page continues in the narrower main column, leaving a substantial left gutter. Both main hero actions use equally prominent orange styling.

**Employer consequence:** a large part of the layout reinforces identity while reducing space for project evidence. Two equally strong actions compete visually.

**Fix:** integrate the useful contact/profile details into the hero, or limit the rail to the hero region and let later sections span the available width. Choose a primary action and a quieter secondary action. Preserve direct access to résumé, email, and source profiles.

### 25 — P2: Dense nested cards and small muted labels compete with content

**Visual judgment, not a blanket contrast failure.** Similar rounded panels appear around sections, subsections, project metadata, badges, and buttons. Large amounts of body copy are muted. The resulting hierarchy is consistent but monotonous, and multiple headings wrap into awkward narrow blocks. Main buttons are generally easy to recognize.

**Fix:** reserve containers for meaningful grouping, use more simple rows/dividers, reduce repeated eyebrow labels and pills, and widen key text blocks. Check small metadata and body text against the actual composited background. Axe left many contrast cases for manual review, so this report does not certify or broadly condemn contrast compliance.

The portrait itself is a useful human signal. The About photograph is backlit and scenic; a clearer crop/exposure is optional polish, not a reason to replace it or remove personality.

### 26 — P2: The mobile contact-page kicker sits underneath the fixed header

**Measured and visible.** At 390 width the fixed header ended at Y=69 while the section kicker began at Y=64. The top of the label is obscured.

**Fix:** account for header height in the contact page's top spacing. Check the first content on every route at narrow widths and with enlarged text. The main contact heading and form remained usable.

Evidence: [contact screenshot](evidence-2026-11-16/contact-mobile.png); [browser measurements](evidence-2026-11-16/browser-checks.json).

### 27 — P2: The mobile drawer does not contain keyboard focus or close on Escape

**Reproduced.** Opening the menu left focus on the trigger. Tab then moved into its links and eventually into the background Email, LinkedIn, and Call links while the drawer remained open. Escape left `aria-expanded` true. The drawer is exposed as navigation rather than a modal dialog, and background scrolling was not locked.

**Employer consequence:** a portfolio emphasizing accessibility should handle this common interaction reliably.

**Fix:** implement a coherent modal-drawer pattern: move focus inside on open, keep focus inside while open, close on Escape, restore focus to the trigger, and prevent interaction with obscured background content. Use an appropriate accessible component rather than only an overlay and transform.

Sources: [Navbar/index.js](../../src/components/molecules/Navbar/index.js); [interaction evidence](evidence-2026-11-16/browser-checks.json).

### 28 — P2: Keyboard users have no skip link or deliberate route-focus handoff

**Confirmed in markup/source.** The site has no skip-to-main link. Route changes scroll the window, but do not intentionally focus the new main heading or announce a changed page title. The navigation can also hide on downward scrolling without a dedicated focus-management policy.

**Fix:** provide a visible-on-focus skip link and a stable main-content target. On client navigation, manage focus in a predictable way and update the title. Ensure focusing navigation always makes it visible. Validate the entire project-to-résumé-to-contact path by keyboard.

Source: [App.js](../../src/App.js); [ScrollToTop/index.js](../../src/components/atoms/ScrollToTop/index.js); [Navbar/index.js](../../src/components/molecules/Navbar/index.js).

### 29 — P2: The rotating hero has no explicit manual controls

**Confirmed.** The hero auto-rotates and pauses for hover/focus or reduced-motion preference. It has no visible previous/next or persistent pause control. Touch users cannot choose a specific preview directly through those controls.

**Fix:** a static strongest-project preview is sufficient. If rotation is retained, provide accessible pause and selection controls and verify that content remains predictable during focus changes. Reduced-motion support is a positive foundation, but it does not replace a usable control for everyone.

Source: [Banner/index.js](../../src/components/molecules/Banner/index.js).

## Findings: implementation and repository presentation

### 30 — P2: Page metadata does little to support employer sharing or discovery

**Confirmed.** Checked pages retain the same generic title and description. The entry HTML has no Open Graph/Twitter preview configuration, canonical URL, or structured profile metadata. `sitemap.xml` returned 404. Combined with the route response problem, this weakens how a shared project is identified outside the app.

**Fix:** add accurate route-specific titles/descriptions and intentional share imagery, with a valid canonical strategy and sitemap. Consider prerendering public portfolio pages when it improves delivery. Fix HTTP routing before spending time on less consequential keyword metadata.

Source: [index.html](../../index.html); [App.js](../../src/App.js); [live link checks](evidence-2026-11-16/link-checks.json).

### 31 — P3: The hero's raw text concatenates its words

**Confirmed.** The visual headline looks spaced because of flex gaps, and its accessible label provides a readable name. Its raw `textContent`, however, is `Cleanfrontendinterfacesthatshipfast.` because each word span is adjacent without a text-space separator. The scraper also exposed the concatenation.

**Fix:** preserve actual spaces in the DOM while keeping animation wrappers. This improves copying, extraction, and interpretation by tools that use text content. This is not a claim that the heading is universally unreadable to assistive technology; the current `aria-label` matters.

Source: [Banner/index.js](../../src/components/molecules/Banner/index.js), headline mapping.

### 32 — P3: A mounted project view can become blank on an invalid-ID transition

**Reproduced edge case, not a normal-link failure.** Direct loading of an unknown ID redirected to the archive. Transitioning an already-mounted valid detail view to an unknown ID through client history left an empty body. The component returns before several `useMemo` hooks when the item is missing, creating an unstable hook ordering. That is a likely implementation cause; the browser output did not expose a useful React stack trace.

**Fix:** keep hooks unconditional, or remove these inexpensive memoizations and put the validated detail content in a child component. Add an appropriate error boundary and a meaningful missing-project outcome. Verify both direct loading and transitions from a valid item.

Source: [ProjectDetails/index.js](../../src/components/molecules/ProjectDetails/index.js), lines 141–155; [edge-case evidence](evidence-2026-11-16/browser-checks.json).

### 33 — P2: Existing tests miss the failures most relevant to hiring

**Confirmed.** Four tests cover home rendering, contact rendering, one detail page, and a generic unknown route. They do not verify source-link correctness, project classifications, contact success/failure, filtering, menu keyboard behavior, HTTP delivery status, or valid-to-invalid project transitions. No lint script is defined in `package.json`.

**Fix:** add a small set of meaningful checks around those failure-prone boundaries, especially content/link consistency and menu behavior. Add hook linting. Avoid adding tests that merely repeat static marketing sentences. Keep a periodic anonymous link check because external availability changes.

Source: [App.test.js](../../src/App.test.js); [package.json](../../package.json).

### 34 — P2: The dependency tree reports advisory debt

**Confirmed package inventory, not validated exploitability.** `npm audit --omit=dev` reported 11 affected packages in the installed tree: eight high and three moderate. The output includes routing packages and transitive tooling packages. These counts are not eleven demonstrated attacks against the deployed portfolio.

**Fix:** review advisory reachability, remove unused packages, and update deliberately through tested changes. Do not run a blind force-upgrade. The build also warns that Browserslist data is stale, and the test toolchain emits a deprecated `act` warning.

Evidence: [npm advisory output](evidence-2026-11-16/npm-audit.json). Current production JavaScript's primary local bundle was about 86.6 kB gzip; this report did not find a bundle-size failure that would justify a framework rewrite.

### 35 — P3: Public repositories are unevenly prepared for an employer

**Confirmed spot checks.** Dental-Demo, Mobile-Details, Zekie-Detailing, and LiamsPetProject had no root README returned by GitHub's README endpoint. GreenScape retains the framework starter README. Blackjack's README retains a screenshot placeholder and an outdated coming-soon demo statement. The Futons README has an outdated clone path. The corrected finance repository has useful setup/architecture material, but no repository description/homepage metadata was exposed and the clone command still has a placeholder URL. The local portfolio README links a screenshot section that is absent and contains minor copy errors.

**Employer consequence:** clicking Source code should immediately explain what the reviewer is seeing and how to inspect it. Missing/default documentation gives away an easy opportunity to demonstrate communication.

**Fix:** prepare the three featured repositories first: concise purpose, accurate screenshot, role/scope, stack, runnable setup, example environment, known limitations, and a short implementation explanation. Keep sample data clearly synthetic. Add repository descriptions and relevant homepage/demo links.

### 36 — P3: Public document files and personal demo content deserve deliberate review

**Observed exposure; contents not assessed.** The public Zekie repository root lists contract and proposal `.docx` files. This audit did not open those documents or determine whether they contain confidential material. The gift application's public documentation also includes personal context unnecessary for a hiring demonstration.

**Fix:** review whether those files are intentionally public and appropriate to share. If not, address access and repository history as appropriate to the actual contents. This is a review item, not a confirmed confidentiality breach.

Source: [Zekie repository](https://github.com/zackaryzbrown/Zekie-Detailing); [gift app repository](https://github.com/zackaryzbrown/Valentines).

### 37 — P3: Decorative work continues while idle, and image delivery could be more targeted

**Confirmed in source; performance impact not benchmarked.** The ambient effect runs a continuous animation-frame loop that writes CSS variables even after the pointer settles. The hero preloads all showcase screenshots at a large width. Most project screenshots lack responsive `srcSet` selection despite being displayed much smaller on phones. Several unused legacy UI libraries/components remain in the source/dependency inventory.

**Fix:** stop the pointer loop when movement settles, load only the imagery needed, and choose screenshot widths appropriate to the rendered size. Remove unused dependencies after confirming references. Keep the existing reduced-motion and image-format optimizations. A cached remote browser's fast paint reading is not proof of fast mobile performance; establish a repeatable cold-mobile measurement before making stronger claims.

Sources: [App.js](../../src/App.js); [Banner/index.js](../../src/components/molecules/Banner/index.js); [Items.js](../../src/Utils/Items.js); [package.json](../../package.json).

### 38 — P3: Contact robustness and secondary details have smaller gaps

**Source review and limited live verification.** The live portfolio form is configured and produced the expected fallback when an intercepted API request was forced to fail. Actual delivery remains unverified. The fetch has no explicit timeout; trimmed whitespace-only content is not rejected by a second validation step; there are no explicit content-length limits. The unconfigured-form branch appears only after a visitor fills and submits the form. No print stylesheet is defined for the HTML résumé. The X profile returned 404 in the link check, but social-platform restrictions can affect automated access; LinkedIn returned a platform-specific blocking response, which is not evidence that the profile is broken.

**Fix:** verify real delivery through an authorized test when needed, add bounded pending/error behavior and meaningful input validation, and communicate configuration unavailability before collecting effort. Add print styling if the HTML résumé is intended to print. Manually verify the X destination or remove it if it adds no professional value. Correct small inconsistencies such as review grammar, Python capitalization, library names, and action labels during the same editorial pass.

## Recommended project treatment

These are editorial recommendations, not ratings of code that was not fully audited.

| Project | Recommended treatment | Required repair or evidence |
| --- | --- | --- |
| JustMalikBeats | Feature | Specific personal ownership, meaningful commerce/UI decisions, bounded outcomes |
| My Personal Accountant | Feature | Replace links with PersoanlAccountant; add a synthetic-data walkthrough or demo; keep facts consistent |
| Cute Pet Showdown | Feature or strong support | Add README, explain community/volunteer/client relationship, show moderation/voting decisions without requiring a transaction |
| MHKTraining | Feature after access repair | Correct/remove inaccessible source link; provide safe demo or narrated tour of authenticated UI |
| The Futons | Strong visual/supporting example | Remove stale account/review claims; explain media and content-navigation choices |
| A Child's Perspective | In progress until inspectable | Approved preview/case study and explicit launch status |
| Mobile Detailing | Concept/prototype unless client status is substantiated | Remove unsupported SMS/maps claims; label simulated workflows |
| Mobile Auto Detailing / Zekie | Verify relationship; supporting example | Accurate booking status, README, deliberate handling of public documents |
| North Peak Dental | Concept unless client status is substantiated | Accurate intake/delivery scope; substantiate or soften compliance language |
| GreenScape Pro | Verify relationship; supporting example | Project-specific README and evidence for described functionality |
| Floor Hosting | Assessment/demo | Reclassify from client work; explain the actual assignment and constraints |
| Trailhead Cycles | Secondary WordPress example | Demonstrate the custom PHP/catalog/inventory work before making those claims |
| Keepsake Deck | Optional personal lab | Sanitized demo, accurate stack, specific state/workflow explanation |
| Roulette Risk Lab | Optional interaction/probability lab | Clear computational/visualization decisions and limitations |
| Blackjack trainer | Optional interaction lab | Fix README placeholders and demo link; explain the implemented scope |
| Pong | Small archive item or omit | Correct repository; limited relevance to the strongest frontend application story |

## A shorter employer journey

1. **Hero:** name, role/location, one specific sentence, selected-work action, accessible résumé, and direct contact.
2. **Three selected projects:** each with a recognizable image, the problem, your ownership, one concrete decision/result, and accurate case-study/source/demo links.
3. **One working-style section:** a few evidence-backed points about collaboration, testing, accessibility, and delivery.
4. **Two contextualized testimonials.**
5. **Contact:** email/LinkedIn plus the optional form.

Keep the complete archive available, but make it optional. Use About for the career transition and interests rather than repeating the homepage's claims.

## A case-study structure that would add real value

| Field | What the reader should learn |
| --- | --- |
| Context | Who the project served and whether it was commissioned, volunteered, personal, or fictional |
| Your role | What you personally owned, who else contributed, and what already existed |
| Problem | A concrete task or constraint the implementation needed to address |
| Decision | A specific choice, the alternative considered, and the tradeoff |
| Evidence | A captioned screen, small code example, reproducible check, or observed behavior |
| Result | What shipped or improved, with honest limits and no invented measurements |
| Current status | Live, private, in progress, prototype, or archived; date last checked |

For example, a real explanation of why the MHK schedule uses a particular mobile layout would teach a reviewer more about your frontend judgment than another generic statement about responsiveness. The actual reason should come from the project, not from this audit's speculation.

## Repair checklist

- [ ] Make the résumé anonymously accessible and verify the PDF itself.
- [ ] Replace both finance links with the supplied PersoanlAccountant URL.
- [ ] Correct/remove the unavailable MHK source link and the incorrect Pong link.
- [ ] Resolve or accurately label the Coming Soon client destination.
- [ ] Separate commissioned, volunteer, personal, assessment, and fictional work; recalculate counts.
- [ ] Reconcile every promoted feature with the linked implementation.
- [ ] Correct HTTP status handling on valid public routes.
- [ ] Write project-specific narratives for the three featured applications.
- [ ] Move selected work above repeated capability claims and reduce gallery length.
- [ ] Simplify the résumé and rebalance its layout.
- [ ] Repair mobile menu focus/Escape behavior, skip navigation, and route focus/title handling.
- [ ] Fix the contact header overlap and preserve spaces in the headline DOM.
- [ ] Add project-specific metadata and sharing previews.
- [ ] Prepare featured public repositories with accurate READMEs and demo guidance.
- [ ] Add targeted regression checks, review dependency advisories, and remove unused code.

No application content or implementation was changed during this audit. The added files contain the report and its evidence.
