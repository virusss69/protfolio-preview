# VIRUS Portfolio --- Master Project Brief for Google Antigravity

## 1. Purpose and expected final result

Build a complete, polished, responsive personal portfolio website for
**Karim Hatem**, professionally known as **VIRUS**.

This is an implementation brief, not a request for a design proposal.
Inspect the existing project, make sensible technical decisions, build
the website, test it, and report what is complete and what still needs
content.

The final website should: - Present Karim as a professional **Video
Editor & Motion Graphics Designer**. - Make the quality and range of his
work easy to explore. - Have a distinctive cinematic visual identity
rather than looking like a generic portfolio template. - Work well on
desktop, tablet, and mobile. - Be easy to update later, especially
project descriptions, YouTube links, thumbnails, and contact details. -
Be deployable to Vercel using the free Hobby plan.

Do not stop after producing a plan, wireframe, or static mockup. Build
the functioning website.

------------------------------------------------------------------------

## 2. Personal brand and positioning

**Full name:** Karim Hatem\
**Professional name:** VIRUS\
**Role:** Video Editor & Motion Graphics Designer

**Main hero headline:**

> I DON'T JUST EDIT VIDEOS. I BUILD VISUAL STORIES.

**Supporting tagline:**

> Creative thinking. Thoughtful editing. Stories that connect.

Karim has been developing his editing skills since **2016**.

His work spans: - Documentary - Motion Graphics - Talking Head -
Gaming - Meme-driven content - Storytelling-focused videos

His strongest areas are: - Video Editing - Motion Graphics -
Storytelling

Additional skills and experience: - Sound Design - Color Grading -
Creative Planning - Project Management

His creative approach: he likes to plan each video before execution,
understand the idea and its story, choose the right visual approach, and
keep developing his creativity.

Do not invent clients, awards, testimonials, performance statistics,
employment dates, or results.

------------------------------------------------------------------------

## 3. Visual identity and art direction

**Creative direction:** Dark Cinematic × Creative Editorial.

### Color palette

  Use                 Color
  ------------------- -----------
  Main background     `#0B0B0B`
  Secondary surface   `#171717`
  Accent red          `#FF3434`
  Main text           `#F2F2F2`
  Secondary text      `#A0A0A0`

### Visual principles

-   Cinematic, editorial, minimal, bold, and premium.
-   Strong typography and deliberate negative space.
-   Red is an accent, not a color that floods every section.
-   Use contrast, composition, image treatment, and typography to create
    impact.
-   Avoid generic portfolio layouts, excessive gradients, excessive
    glow, and decorative effects without purpose.
-   Choose a modern, highly readable sans-serif typeface or a considered
    font pairing.
-   Keep the interface polished and easy to navigate.

### Hero portrait --- important asset requirement

The user has a real portrait intended for the website. It is a portrait
with curly hair, black sunglasses, a black hoodie, dramatic red
lighting, and a dark background.

**Use the actual portrait file supplied by the user in the project
assets. Do not generate a replacement person, use stock photography, or
substitute a similar image.**

If the image is not present in the project directory, do not pretend it
is available. Build the hero with a clearly identifiable temporary image
slot and tell the user exactly where to place the portrait file. The
intended filename can be `public/profile.jpg`, but support the actual
file extension if it differs.

### Hero composition

The selected direction is **Cinematic Portrait**: - The portrait is a
major visual element. - Large VIRUS typography sits beside or interacts
with the portrait. - Dark background with restrained red lighting
accents. - Strong hierarchy and an intentional editorial composition. -
Do not make this a typography-only hero.

------------------------------------------------------------------------

## 4. Website architecture and navigation

Build: 1. One long-form homepage. 2. One dedicated detail page for each
project.

### Main navigation

Brand: **VIRUS**

Navigation links: - WORK - ABOUT - EXPERIENCE - CONTACT

Include a prominent **LET'S TALK** action.

Use a clean fixed or transparent navigation treatment that works on
desktop and mobile. Mobile navigation must be intentional and usable,
not merely a compressed desktop menu.

### Homepage sections --- in this order

1.  Hero
2.  Selected Work
3.  About Me
4.  Experience
5.  Expertise & Skills
6.  Contact
7.  Footer

The Selected Work section should feature all five project categories,
with a clear visual distinction between project cards. Make the project
order easy to change from a central data file. Do not assume a final
ranking beyond the project information in this brief.

------------------------------------------------------------------------

## 5. Homepage content

### Section 1 --- Hero

Display: - `KARIM HATEM` - `VIRUS` -
`VIDEO EDITOR & MOTION GRAPHICS DESIGNER`

Headline:

> I DON'T JUST EDIT VIDEOS. I BUILD VISUAL STORIES.

Supporting tagline:

> Creative thinking. Thoughtful editing. Stories that connect.

Calls to action: - `VIEW MY WORK` --- scrolls to Selected Work. -
`LET'S TALK` --- navigates to or scrolls to Contact.

Use the actual user portrait asset as described above.

### Section 2 --- Selected Work

Show these five projects: 1. TENFOLD 2. KIDS GAME REELS 3. UI DESIGN
VIDEOS 4. BMO 5. THE ELEMENTS

Each project card must link to its own dedicated project page.

Create a visually compelling editorial gallery with varied but coherent
card compositions, strong project titles, appropriate image/video
preview areas, and subtle hover interactions.

Do not present stock images or invented imagery as actual client work.
If project thumbnails are not supplied, use tasteful, clearly
replaceable placeholders or designed typographic treatments. Keep the
thumbnail source editable.

### Section 3 --- About Me

Use this English copy, with sensible paragraph formatting:

> I'm a Video Editor and Motion Graphics Designer with a passion for
> creative storytelling and visual communication. I've been exploring
> and developing my editing skills since 2016, working across a variety
> of formats including documentaries, motion graphics, talking-head
> videos, gaming content, and meme-driven storytelling.
>
> I believe great editing starts long before the timeline. Every video
> needs a clear plan, a creative direction, and the right approach to
> bring its story to life. That's why I focus on understanding the idea,
> planning the execution, and constantly pushing my creative boundaries.
>
> Beyond editing, I have experience in project management and team
> leadership. During my time at Pixels, I progressed from Video Editor
> to Project Manager, where I was responsible for reviewing edits,
> assigning projects, participating in recruitment, and matching people
> with projects based on their skills and creative style.
>
> I'm always looking for new ways to think, create, and turn ideas into
> compelling visual experiences.

Do not add unsupported claims or specific employment dates.

### Section 4 --- Experience

Company: **PIXELS**

Career progression: **Video Editor → Project Manager**

Known responsibilities: - Reviewing videos after editors completed
them. - Planning and distributing projects. - Matching editors to
projects based on their skills and creative styles. - Participating in
hiring/recruitment.

Present this as a clean, visually interesting timeline or editorial
experience section.

The exact employment duration and dates are not confirmed. Do not invent
them.

### Section 5 --- Expertise & Skills

Display these skills: - Video Editing - Motion Graphics - Storytelling -
Creative Planning - Sound Design - Color Grading - Project Management

Use a visual layout that fits the creative direction. Avoid fake
proficiency percentages, progress bars, or ratings.

### Section 6 --- Contact

Headline:

> HAVE A STORY TO TELL? LET'S MAKE IT HAPPEN.

Use these contact details:

-   **Instagram:** https://www.instagram.com/kvriim_v/
-   **Facebook:** https://www.facebook.com/kar.em.3139/
-   **Discord:** `viirruss.`
-   **Phone:** `01127567787`
-   **Email:** `viirusss69@gmail.com`

Requirements: - Instagram and Facebook open the supplied URLs. - Phone
uses a `tel:` link; use international format `+201127567787` for the
link target while displaying the familiar number if desired. - Email
uses a `mailto:` link. - Discord displays the exact username and offers
a copy-to-clipboard interaction. Do not invent a Discord invite URL. -
Do not invent a WhatsApp link or claim that the number is
WhatsApp-enabled.

Add a professional footer with KARIM HATEM / VIRUS branding.

------------------------------------------------------------------------

## 6. Project detail pages

Create a separate page for each of the five projects. Use a consistent
reusable project-page system, while allowing each project to have its
own visual presentation.

Each project page should support: - Project title and category. - A
short overview. - Video gallery with YouTube embeds. - The creator's
role / responsibilities, only where confirmed. - Relevant skills, only
where supported. - Previous / next project navigation. - A link back to
all work / the homepage.

Do not fill missing information with guesses. Make missing copy,
thumbnails, and video URLs easy to add later.

### Project 1 --- TENFOLD

There are four confirmed YouTube videos:

1.  https://www.youtube.com/watch?v=IQCTO_vLJY4
2.  https://www.youtube.com/watch?v=D0fW5F3OOBU
3.  https://www.youtube.com/watch?v=N0F5R-tsW44
4.  https://www.youtube.com/watch?v=X3bgx2dHUFU

Confirmed role: - Video Editing - Motion Graphics - Sound Design - Color
Grading

Karim handled post-production and was not responsible for filming.

Suggested project description:

> Responsible for the post-production process, including video editing,
> motion graphics, sound design, and color grading, transforming the
> supplied footage into polished final videos.

Do not claim that Karim filmed the footage or was responsible for
scripting or creative direction.

### Project 2 --- KIDS GAME REELS

-   Approximately seven videos.
-   The videos are intended to be added from YouTube.
-   The links are not included in this brief yet.
-   Create a project page and a flexible gallery that can hold the
    videos later.
-   Do not invent video URLs, project results, or unconfirmed
    responsibilities.

### Project 3 --- UI DESIGN VIDEOS

-   Two videos for a company, presenting UI design / UI animation work.
-   Video URLs are not included in this brief yet.
-   Create a project page and slots for two YouTube videos.
-   Karim's exact responsibilities on this project have not been fully
    confirmed. Do not state that he was responsible for editing only,
    animation, sound, or any other specific task until confirmed. Keep
    the role field editable or omit it for now.

### Project 4 --- BMO

-   A video about sleep, created for a YouTube creator named Bmo.
-   The user considers this a strong piece of work.
-   Video URL and detailed role are not included in this brief yet.
-   Create a featured project page with an editable video slot.
-   Do not invent additional responsibilities or project details.

### Project 5 --- THE ELEMENTS

This is Karim's personal creative project, not a client project.

Concept: Life is represented through eight interconnected elements: 1.
Health 2. Time 3. Energy 4. Money 5. Relationships 6. Ambition 7. Mental
Peace 8. Security

The concept explores how improving or prioritizing one part of life can
sometimes affect or drain another.

The project uses personal documentary-style storytelling, motion
graphics, and visual metaphors. It should be framed as a personal
reflection and creative exploration, not as a religious or universal
doctrine.

Do not expose private relationship details or add personal information
beyond this project description.

The final video URL is not included yet. Create an editable YouTube
video slot.

------------------------------------------------------------------------

## 7. YouTube video system --- videos can be added later

**Use YouTube only. Do not use TikTok embeds.**

The user may add or update the remaining video links after the website
has been built. The website must be complete and usable before all video
URLs are supplied.

Implement a reusable video component with: - Responsive player sizing. -
Support for standard landscape videos and vertical videos / YouTube
Shorts. - Thumbnail preview before loading the YouTube iframe. -
Click-to-load or equivalent lazy loading to avoid loading every iframe
at page load. - Correct YouTube video ID handling. - Clear empty states
for projects whose video URLs have not been added yet.

Keep all project data and YouTube URLs in one centralized, easy-to-edit
data file (for example, `src/data/projects.js` or an equivalent
structure appropriate to the chosen framework).

Requirements for the centralized data: - Each project has a stable slug,
title, overview, optional role, thumbnail reference, and a list of video
URLs / IDs. - Projects with missing URLs should have an empty list or
clearly marked editable placeholders, not fake URLs. - Adding a new
YouTube URL should not require editing the layout components. - Preserve
any supplied URL parameters only if they are useful; do not lose the
correct video ID.

The user does not need to supply every video link before the first
build.

------------------------------------------------------------------------

## 8. Motion and interaction

Create a cinematic but performant experience.

Possible effects: - Smooth scrolling. - Elegant section reveal
animations. - Staggered typography entrances. - Subtle portrait
reveal. - Subtle image parallax only if it does not harm usability or
performance. - Project-card hover interactions. - Refined page
transitions. - Restrained red accent interactions. - Back-to-top control
if useful.

Keep animations intentional and lightweight. Avoid excessive motion and
unnecessary animation libraries.

Respect `prefers-reduced-motion` accessibility preferences.

------------------------------------------------------------------------

## 9. Responsive behavior and accessibility

The website must be carefully designed for: - Desktop - Laptop -
Tablet - Mobile

Do not simply shrink the desktop layout. Recompose sections for smaller
screens, especially: - Hero portrait and headline. - Project gallery. -
Navigation. - Video players. - Contact section.

Use semantic HTML, keyboard-accessible controls, visible focus states,
sufficient contrast, and useful alternative text for meaningful images.

------------------------------------------------------------------------

## 10. Technical implementation requirements

1.  Inspect the existing project directory before changing anything.
2.  If the directory is empty, initialize a suitable modern frontend
    project.
3.  Choose a maintainable, widely supported stack that works well with
    Antigravity and Vercel. Avoid unnecessary dependencies.
4.  Build reusable components for navigation, hero, project cards,
    project pages, video embeds, contact links, and footer.
5.  Keep project data centralized and editable.
6.  Use the actual user-supplied portrait asset when it is present.
7.  Optimize images and use lazy loading where appropriate.
8.  Ensure all navigation, buttons, project routes, and external links
    work.
9.  Add page titles, descriptions, and basic SEO / social-sharing
    metadata.
10. Avoid exposing credentials, secrets, or private configuration.
11. Check for broken routes, missing assets, layout overflow, and
    browser-console errors.
12. Ensure the project can be built for production.

Do not overwrite or delete existing user files without checking what
they contain.

------------------------------------------------------------------------

## 11. Deployment readiness

Prepare the project for deployment to **Vercel Hobby (free)**.

-   Include the correct build configuration.
-   Ensure direct navigation to individual project pages works after
    deployment.
-   Explain the deployment steps clearly after implementation.
-   Do not claim the website has been deployed unless deployment has
    actually been completed.
-   Do not require a paid service for the basic website.

------------------------------------------------------------------------

## 12. Execution workflow for Antigravity

Follow this sequence:

### Phase 1 --- Inspect

-   Inspect the opened project folder and available assets.
-   Identify whether a framework or existing codebase is already
    present.
-   Check whether the actual portrait file exists.
-   Do not assume files from the ChatGPT conversation are automatically
    available inside this project.

### Phase 2 --- Build

-   Implement the full homepage.
-   Implement all five project detail pages.
-   Implement the centralized project data structure.
-   Add the four supplied Tenfold YouTube videos.
-   Keep the other project video galleries ready for URLs to be added
    later.
-   Implement responsive design, interactions, and accessibility
    requirements.

### Phase 3 --- Verify

-   Run the available development/build checks.
-   Fix errors found during testing.
-   Verify navigation and all five project routes.
-   Verify the four Tenfold video IDs and embeds.
-   Verify that projects with missing links display a deliberate empty
    state rather than broken players.
-   Check desktop and mobile layouts.

### Phase 4 --- Handover

When finished, provide: 1. A concise summary of what was built. 2. The
main files and folders created. 3. The exact location where the user can
add or edit YouTube links. 4. The exact location where the portrait
should be placed if it was missing. 5. Any remaining content needed from
the user. 6. Clear steps to run the website locally. 7. Clear steps to
deploy it to Vercel.

Do not ask the user to provide every missing video URL before building.
Build the complete structure first and leave the missing content
editable.

------------------------------------------------------------------------

## 13. Final quality standard

The finished website should feel like a custom-designed portfolio for a
creative professional with a recognizable identity.

A visitor should quickly understand: - Who Karim Hatem / VIRUS is. -
What he does. - The range and quality of his work. - His creative
approach and experience. - How to contact him.

**Build the complete working website now. Do not stop at a proposal or a
visual concept.**
