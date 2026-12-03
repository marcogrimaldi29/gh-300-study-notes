# Accessibility

I want everyone preparing for GH-300 to be able to read and get around these notes, including people who use a keyboard instead of a mouse, a screen reader, screen magnification, high zoom or any other assistive technology. This statement covers what the site does today, how it was last checked, where it still falls short, and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** This is the goal that guides the work, not a claim of conformance. The site has been checked against it by me, as described under [Latest Check](#-latest-check), not audited by a third party.

---

## ✅ What's in Place

- **Keyboard:** every link and control works from the keyboard and shows a clear focus outline. A **Skip to content** link comes first on every page. On smaller screens, the navigation drawer moves focus inside when it opens, **Esc** closes it and returns focus to the menu button, and its links stay out of the Tab order while it's closed. Wide tables and code blocks that scroll sideways can take keyboard focus, so you can scroll them with the arrow keys.
- **Search:** open it with **Ctrl+K** (**Cmd+K** on a Mac) or **/**. It uses a native dialog, the number of results is announced as you type, the arrow keys move through the results, and **Esc** closes it.
- **Screen readers:** each page declares its language and uses landmarks for the header, navigation, main content and footer. The sidebar, the **On This Page** outline, the previous/next links and the floating **Home** and **Back to top** buttons sit in labelled navigation regions, the sidebar marks the page you're on, and icon-only buttons have text labels. Headings follow in order without skipping levels. The animated code in the page background is hidden from screen readers.
- **Images:** every image has alt text. The notes don't use diagrams.
- **Colour and contrast:** all text meets the WCAG AA contrast ratio of 4.5:1. Links in running text are underlined, and callouts start with an icon as well as a colour, so colour is never the only signal.
- **Motion:** if your device asks for reduced motion, the animated background stands still, and the floating buttons, search and scrolling stop animating.
- **Zoom and small screens:** the layout reflows down to 320 pixels wide (the equivalent of 400% zoom) without the page scrolling sideways. Below 900 pixels, the sidebar becomes a drawer opened from the menu button.
- **Print:** printing leaves out the header, the sidebar, the animated background and the previous/next links.

## 🔍 Latest Check

**December 3, 2026.** I checked all nine pages with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules, at desktop width (1,280 pixels) and at 320 pixels, loading each page fresh for every run. The site has a single dark theme, so there was no second theme to check. Besides each page as it loads, I scanned it scrolled down with the floating buttons showing, with the search dialog open and showing results, and, at 320 pixels, with the navigation drawer open.

Axe can't measure every piece of text, so I measured the rest myself: the gradient title on the home page at widths from 320 to 1,600 pixels, table cells under the fixed header, the header wordmark, code, the floating buttons' tooltips, the search highlights and the keyboard hints in the search dialog. By hand, I also checked the Tab order forwards and backwards from the top of a page, that nothing invisible can take focus, focus indicators on every control including the search field, the drawer and search with the keyboard, reflow at 320 pixels, keyboard access to everything that scrolls sideways, table markup, alt text and heading levels.

The first pass found these WCAG failures:

- **Contrast (1.4.3):** the site's muted grey reached only 3.1:1 to 4.1:1, which affected labels, badges, captions and notes on every page, and the search highlight left snippet text at 2.3:1
- **Use of colour (1.4.1):** links in running text stood out from the words around them by colour alone
- **Reflow (1.4.10):** a long file path on the Exam Tips page made the page scroll sideways at 320 pixels
- **Keyboard (2.1.1):** wide tables and code blocks that scroll sideways on small screens couldn't take keyboard focus
- **Focus order and focus visible (2.4.3, 2.4.7):** on small screens, the closed drawer's links could take focus while off-screen, the menu button came before the controls drawn to its left, and the search field had no focus indicator
- **Label in name (2.5.3):** the search button showed "Type / to search" but was named "Search the study notes"
- **Name, role and value (4.1.2):** each search result put a link inside a list option, and the menu button didn't say whether the drawer was open
- **Content on hover or focus (1.4.13):** the floating buttons' tooltips couldn't be dismissed with Esc, and vanished when the pointer moved onto them

It also found best-practice issues: skipped heading levels, unlabelled navigation regions, content outside landmarks, three empty table header cells, and a background animation that kept moving when reduced motion was requested.

All of them were fixed. A re-check of the same pages, widths and states found no violations, and every measured text now reaches at least 4.5:1.

Automated tools catch only part of what matters, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or another assistive technology, treat it as a bug and report it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above are automated or done by keyboard. Nobody has yet worked through the notes with NVDA, JAWS or VoiceOver.
- **No automated check runs when the site is published,** so a later change could introduce a problem that stays until the next manual check.
- **Dark theme only.** There's no light theme, so the site doesn't follow a light setting on your device, and Windows high-contrast themes haven't been tested.
- **The animated background only stops on request.** It's faint and decorative, but it keeps moving unless your device asks for reduced motion, and there's no control on the page to pause it.
- **Wide tables scroll sideways** on narrow screens rather than shrinking the text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **English only.** The notes follow the English version of the exam and GitHub's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/gh-300-study-notes/issues/new?template=ISSUE_TEMPLATE.md), choose **Site bug** (or **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what got in the way
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, with its version if you know it
- A screenshot or recording, only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: GH-300 Study Notes"**.

## 🔄 What Happens Next

Barriers that stop you reading or moving around the notes come first, ahead of other site bugs and content suggestions. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/gh-300-study-notes/blob/main/.github/CONTRIBUTING.md) explains. If a fix will take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 3, 2026.*
