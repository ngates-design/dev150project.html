# DEV 150 Milestone 3 — Accessibility & Visual Design

<!-- gestsalt princeples -->

# nav-bar:  Similarity

the navigation menu follow this principle using same class id and background and there all grouped in a set 

# form: common region
i used a div to contain in block 
also added border and overflow property set to auto to demand a clean layout

<!-- contrast errors -->

i added, pagination below my footer i was getting low contrast errors due to the hover psuedo class i added with dark grey so i changed the color to black 

Due to me running my project through Wave From the previous assignment I only had two errors



<!-- alert -->

1.PDF  attached to pagination div 

2.on the greater than simple used to navigate between tabs i attached the index.html file so it would return to one if the was on two 

<!-- javascript -->

been practicing so i added in to listen for user actions
check validity and update error messeges
update accesibility status
and claer errors on form reset


<!-- wcag -->

took me forever to debub and understand why i wasnt passing after a little inpection i saw it was my nav bar i fixed text 

<!-- aria -->

also added arias for accesisibility 

<!-- wcag errors -->

i was getting normal text error due to a  white or off-white background being to simalar in color hidding from user


• Safe cross-page execution: Both if (contactForm) and if (navToggle && navMenu) prevent null errors on pages that don't include the contact form (such as index.html and projects.html).
• Deliverable 1 (DOM Interaction): Uses querySelector + addEventListener on .nav-toggle to toggle .is-open on nav ul, visibly updating the page and aria-expanded state without reloading.
• Deliverable 2 (Form Validation): Prevents empty required submissions via the native invalid event, renders accessible error messages in the DOM instead of alert(), and clears them dynamically on input and change.

At least two complete HTML pages with real content (not just placeholder text)



CSS styling applied — responsive on mobile and desktop



Passes a basic WAVE check — aim for zero errors



At least one JavaScript interaction that works



Deployed and live on GitHub Pages