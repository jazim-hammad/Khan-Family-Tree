# Khan Family Tree: update log

Read this first. It tells anyone working on the site, person or AI, where it stands.

**Rules**

1. Newest entry goes at the top of the log. Give it the next number, the date and who did it.
2. Start from the latest files on GitHub, never from an older copy.
3. List what changed and which files. Say what is confirmed, what is family memory and what is only possible.
4. Jazim approved recent photos of adult relatives on 30 December 2026. Photos of anyone who is a child now stay private.
5. Names and family links of living relatives are fine. Leave out their work permits, travel and exact birth dates.
6. Never add passport numbers or full passport scans. This repository is public.
7. Leave people's IDs in `app.js` alone, even when a name is corrected. Links and relationships depend on them.

## Where the site stands (after update 14)

- 224 people, 60 marriages, 6 generations, starting from Nathay Khan. Abdul Ghani's Qureshi family joins through Iqbal Begum and Tahira Ilyas.
- Plain HTML, CSS and JavaScript with no build step. The people, records and layout are all in `app.js`.
- Features: flowing tree, ten views, search, details panel, relationship finder, "Our journey" timeline, a link for each person, portraits.
- 51 people have portraits. Thirteen whole photos are in `photos/family/`, listed in `familyPhotos` in `app.js`.
- To add a portrait: put `name.jpg` and a square `name-face.jpg` in `photos/`, then add `"photo": "name"` to that person's entry in `historicalRecords`.

## Still unknown

- Nathay Khan's father and mother, and the family's ancestral village. No earlier ancestor has been proved.
- How Nathay Khan and Muhammad Sadiq were cousins, and who their shared ancestor was.
- The parents of Abdul Ghani, Ramzan Bibi and Hurmat Bano, and Rashida Azhar's mother, brothers and sisters.
- Alia's husband (possibly Naeem), and the husband of Naheed Akhter.
- Children not named yet for Naheed, Nudrat, Usman, Nosheen, Saima Karim, Sadaf, Alia and Qudsia.
- Whether Fehmeeda, Naseer Khan's wife, was Muhammad Sadiq's daughter.
- Whether Mohammad Bashir Khan and Hakam Ali were born in Lahore or Kenya.
- The details of the family's fish business in Kenya, and the papers for Ramzan Ashiana.
- Whether the Kenya Gazette entries for Bashir and Sharif Khan are our relatives. They are possible matches only.
- Whether a full written family pedigree (shajra) survives for the Qureshi side, and where the original is. Nobody working on this site has seen it, so nothing from it is used.
- The title, edition and page number of the book that Bashir Ahmed Qureshi's portrait comes from.
- Amjad Pervaiz Khan's employer, role and dates in Doha, and where he worked on the Indus Basin Project.

## Log

### 14. 1 January 2027, Claude (handoff compiled by ChatGPT, checked against the original photos)
- No people, marriages, photos or design changed. Still 224 people, 60 marriages and 51 portraits. (`app.js`)
- Abdul Ghani and Iqbal Begum: **the passport does name him as her father.** The handoff said page 5 gave only a care-of address. Claude checked the photo again: under the printed heading "Father's name and address" it says "Mr. Abdul Ghani", "As above". The link stays documented, and the notes now explain both lines. Please do not change this back.
- Iqbal Begum's 1946 endorsement and re-entry permit: both are clearly dated 26 August 1946, so "apparently" is gone.
- Nazeer Begum's death now reads 1970s, after February 1975, instead of late 1970s. Family account.
- Bashir Ahmed Qureshi: removed a guess that he was born later than about 1905. His birth year is still a family estimate.
- Anjum: the family says he had no children.
- Nathay Khan: added a short note that the search is still going on. Nothing new is confirmed about him.
- Research leads, possible namesakes and letters to archives are kept in private notes, not in this repository.

### 13. 1 January 2027, Claude (photo from Jazim)
- Replaced Bashir Ahmed Qureshi's portrait with a much clearer one. It comes from a printed book whose title is not known yet; the page number starts with 18. His younger picture is still in the photo with Abdul Ghani. (`photos/`)
- Recentred 11 small photos so the whole face shows in the circle.
- Corrected the name of Wajahat Samim and Maryam's son from Saleh to Sameh. His ID is still `saleh-wajahat`. (`app.js`)
- Jazim's portrait is now a recent one, at his request. His baby photo is still in the family photos.

### 12. 30 December 2026, Claude (family testimony from Jazim, compiled by ChatGPT)
- Added 59 people and 15 marriages. (`app.js`)
  - Saadia and Hameed Akhtar's children, Saba, Huma, Lalarukh, Bushra and Umair, and Saba's children Meesha and Faris Shafi. Public biographies confirm the parents, Saba's children and Hameed Akhtar's dates.
  - The families of Tahira Ilyas's brothers and sisters.
  - Children of Dr. Abdul Rehman, Saima, Sadaf, Nasir, Nudrat, Usman and Nosheen.
  - Rashida Azhar's father Mirza Abdul Hameed and grandfather Mirza Abdul Majeed, and Dr. Abdul Karim's father Qazi Abdul Aziz.
- Linked people already on the tree instead of repeating them: Samina is Naheed Akhter's daughter; Abdul Moeez (ID `abdul-mueez`) is Afia and Sajid's son; Anum Firasat is Musa Khan's wife and Delara's mother.
- Ramzan Bibi is confirmed by the family as the mother of all seven of Abdul Ghani's children.
- Azhar Iqbal Khan's childhood name, Asad Parvez, is confirmed by the family. Fakhara is now spelled Fakhra Parveen. Hakam Ali's birthplace is marked unresolved.
- Amjad Pervaiz Khan: electrician's trade test passed with credit, 30 April 1962. Claude has not seen the clearer photo of the certificate.
- The layout can now draw cousin marriages inside a family that joined by marriage, families that join in several places, and more than one generation of in-laws. Marriages that ended are marked `former: true`.
- Left out on purpose: unnamed children, possible new babies, Meesha Shafi's children, the Nairobi house, and Naeem as Alia's husband.

### 11. 30 December 2026, Claude (from Tahira Ilyas and Jazim)
- Family testimony from Tahira Ilyas, labelled as such: Nathay Khan died before November 1967; Nazeer Begum died in the late 1970s; Mohammad Sharif Khan was the eldest, born in Kenya in about 1900; the family had a fish business in Kenya.
- Mohammad Bashir Khan's birthplace is now unresolved: Lahore in his passport, Kenya in the family account. The earlier idea that the family moved to Kenya between 1915 and 1918 is withdrawn.
- New person: Ramzan Bibi, wife of Abdul Ghani. She is linked as mother of Bashir Ahmed Qureshi only. To link the others, edit `onlyParentOf` in the `abdul-ghani-iqbal` union in `app.js`.
- New person: Hameed Akhtar, husband of Saadia Hameed (shown before as Sadia; her ID is still `sadia`).
- Added the house Ramzan Ashiana, and Bashir Ahmed Qureshi's estimated birth year, about 1905, marked uncertain.
- "Our journey" now starts in about 1900 and ends with two undated notes.
- Added 15 portraits, a newer one of Aleeza Noor, and five whole photos. (`photos/`)
- Not added: Saba. Claude has not been told how she is related.

### 10. 30 December 2026, Claude (approved by Jazim)
- Added Abdullah (Fatima Hashmi's husband), Imran Khalid's sons Musa Khan, Muhib and Munzir, Musa's daughter Delara Khan, and Bilquees's son Danish. Mothers and surnames that have not been stated are left blank. The tree now has a sixth generation. (`app.js`)
- Added earlier names for Saad, Sohail, Tayyaba and Fatima. They work in search. (`formerNames` in `app.js`)
- Claude has now read pages 1 to 3, 6 and 7 of Mohammad Bashir Khan's 1979 passport. The father's name is spelled Mian Nathey Khan, and the shop is written Khanson's Paint Dealer, Ferozepur Road, Lahore.
- Removed Azhar Iqbal Khan's 1976 travel, because he is living.
- Asked search engines not to list the site. (`index.html`) The site and this repository can still be opened by anyone with the link.

### 9. 30 December 2026, Claude (research by Jazim, his family and ChatGPT)
- Mohammad Bashir Khan: added his birth (15 September 1915, Lahore), his paint business, and his father's name as written in his 1979 passport, Mian Nathay Khan. That father and son link is now documented.
- Moved the nickname Jeeran from Nathay Khan to Nazeer Begum, where it belongs.
- Muhammad Sadiq's details now show Wazir Mohammad as a possible father. He is not a person in the tree and is not counted or used in relationships. (`possibleParent` in `app.js`, `styles.css`)
- Updated Iqbal Begum, Azhar Iqbal Khan, Mohammad Sharif Khan, Sadia, Sohail Ahmed and Hakam Ali. Rashida now shows as Rashida Azhar; her ID is unchanged.
- "Our journey": five new stops. The vague "About 1980" Hajj is now 1979, from passports. The garland photo is undated.
- Held back until the people concerned agree: new marriages, new people and childhood names of living relatives, their exact birth dates, and their travel and work permits.
- Claude worked from ChatGPT's written handoff and has not seen the 1979 and later passports.

### 8. 29 December 2026, Claude (photos and names from Jazim)
- Added old portraits of Jazim, Aleeza Noor, Samiha, Saima (Farjad's wife), Tehmina, Shahzad Hashmi, Fatima Hashmi and Amjad Bilal Hashmi, and a clearer one of Farina. (`app.js`, `photos/`)
- Added four more whole family photos. (`app.js`, `photos/family/`)
- Recent photos were left out on purpose, to keep living relatives private. See rule 4.

### 7. 29 December 2026, Claude (photos and names from Jazim)
- Added 21 portraits: Abdul Ghani and his children, Hurmat Bano, Jahan Ara (wife of Abdul Aziz Siddique), Alia, Samahat, Abid, Firasat, Mohammad Bashir Khan, Tehsin Afza, Sohail, Tayyaba, Rashida, Farina and Dr. Abdul Karim. (`app.js`, `photos/`)
- Added whole family photos to the details panel. (`app.js`, `styles.css`, `photos/family/`)
- Corrected Samahat: he was a brother of Tahira Ilyas, not a sister. Abid's full name is Abid Samim. Firasat is the youngest brother.
- Photo correction: in the studio photo of three children, Alia is on the left, Samahat in the middle and Tahira on the right.
- Not known yet: the three children in Dr. Abdul Karim's family photo, and the child Tayyaba is holding.

### 6. 29 December 2026, Claude (evidence gathered by Jazim, his family and ChatGPT)
- Added 16 people from Abdul Ghani's Qureshi family: six more children, two wives and eight more grandchildren. Source: Jazim's grandmother. New IDs only; no existing ID changed. (`app.js`)
- Tahira Ilyas now has her parents, Bashir Ahmed Qureshi and Hurmat Bano, so the tree shows that she and Amjad Pervaiz Khan were first cousins.
- Amjad Pervaiz Khan: fixed an old birth date of 5 May 1942 to 15 May 1942; added his school certificate, training, WAPDA medal, marriage, reported work in Qatar and death in 1988. Documented and family-reported facts are labelled separately.
- Nathay Khan's wife is now Nazeer Begum. Displayed names are now Sohail Ahmed and Tayyaba; older names still work in search.
- Added notes for Nathay Khan, Muhammad Sadiq, Abdul Ghani, Mohammad Bashir Khan, Azhar Iqbal Khan, Rashida Hameed and Dr. Abdul Karim.
- Added five stops to "Our journey" and a Qureshi view. The layout can now draw a second family that joins the tree in two places. (`app.js`, `styles.css`)
- Left out on purpose: exact birth dates of living relatives, Bilquees's son, Kalay Khan, and Kenya Gazette names as family members.
- Claude worked from ChatGPT's written handoff and has not seen the school certificate, medal, birth certificate or hospital certificate.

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
