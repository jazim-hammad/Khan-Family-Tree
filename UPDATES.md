# Khan Family Tree: update log

Read this first. It tells anyone working on the site, person or AI, where it stands.

**Rules**

1. Newest entry goes at the top of the log. Give it the next number, the date and who did it.
2. Start from the latest files on GitHub, never from an older copy.
3. List what changed and which files. Say what is confirmed, what is family memory and what is only possible.
4. Never add passport numbers or full passport scans. This repository is public.
5. Leave people's IDs in `app.js` alone, even when a name is corrected. Links and relationships depend on them.

## Where the site stands (after update 5)

- 141 people, 40 marriages, 5 generations, starting from Nathay Khan.
- Plain HTML, CSS and JavaScript with no build step. The people, records and layout are all in `app.js`.
- Features: flowing tree, nine views, search, details panel, relationship finder, "Our journey" timeline, a link for each person, portraits.
- Portraits so far: Amjad Pervaiz Khan, Tahira Ilyas, Azhar Iqbal Khan, Nasira Zia, Hammad Amjad Khan, Farjad Amjad Khan, Atika Amjad.
- To add a portrait: put `name.jpg` and a square `name-face.jpg` in `photos/`, then add `"photo": "name"` to that person's entry in `historicalRecords`.

## Still unknown

- Nathay Khan's father and the family's ancestral village.
- Whether Nathay Khan's wife was Naseer or Nazeer Begum.
- Whether the Kenya Gazette entries for Bashir and Sharif Khan are our relatives. They are possible matches only.
- Amjad Pervaiz Khan's employer, role and dates in Doha, and which canal his medal was for.

## Log

### 5. 28 December 2026, Claude
- Added a portrait of Nasira Zia. (`app.js`, `photos/`)

### 4. 28 December 2026, Claude
- Added portraits to cards and the details panel, for the six other people listed above. (`app.js`, `styles.css`, `photos/`)
- Added "Tahira Amjad" as another name for Tahira Ilyas.

### 3. 28 December 2026, Claude
- Corrected the name of Nathay Khan's wife from Wazeer Begum to Naseer / Nazeer Begum. Source: Jazim's father and chachu. Her ID is still `wazeer-begum`. (`app.js`)

### 2. 28 December 2026, Claude
- Added Amjad Pervaiz Khan's work on the Sheraton hotel in Doha to his record and the timeline. Source: family account. His Doha passport of April 1983 supports him being there. (`app.js`)

### 1. 28 December 2026, Claude
- Rebuilt the layout and design, and fixed the search results box. (`app.js`, `index.html`, `styles.css`, `fonts/`)
- Added the relationship finder, "Our journey" and person links.
- Changed the displayed spelling to Mohammad Bashir Khan. His ID is still `mohammad-basheer-khan`.
