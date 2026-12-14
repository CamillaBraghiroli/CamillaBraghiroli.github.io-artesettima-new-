<div id="artesettima" class="title-slide slide section level1">

# ARTESETTIMA

ArteSettima is an independent film criticism magazine founded in 2016 as
an online publication, which has grown over time into a
multidisciplinary cultural ecosystem.

</div>

<div id="weaknesses-of-the-website"
class="title-slide slide section level1">

# Weaknesses of the website

- Neglected

- Outdated

- Chaotic and overwhelming layout

- Low-resolution imagery

- No dedicated print magazine showcase and purchase funnel

- Low interactivity

- No newsletter sign-up

</div>

<div id="refactoring-goals" class="title-slide slide section level1">

# Refactoring goals

- **Increase website interactivity:** Since the platform neither sells
  physical goods like a traditional e-commerce site nor publishes
  breaking news like conventional news outlets, it is crucial to give
  users compelling reasons to return.

- **Add missing key sections** (print magazine showcase with purchase
  options, newsletter subscription form).

- **Reorganize content architecture:** Restructure the layout to make
  navigation more intuitive, user-friendly, and visually appealing.

</div>

<div id="project-structure" class="title-slide slide section level1">

# Project Structure

### **Color Scheme:**

<img src="./media/image2.png"
style="width:1.59233in;height:1.27642in" /><img src="./media/image3.png"
style="width:1.62778in;height:1.26811in" /><img src="./media/image4.png"
style="width:1.59828in;height:1.27605in" />

### **Sections:**

- Landing page

  - Header

  - Hero section

  - Featured Articles

  - GIF video showing some scenes from the podcast

  - Print magazine showcase

  - Footer

- About us

- Buy the Issue section

- “Cinebattiamo”: a space exploring the dialogue between cinema and the
  other arts.

- Editorial Statement

- Archive: a section where you can search for specific articles by
  director.

- Newsletter subscription

</div>

<div id="landing-page" class="title-slide slide section level1">

# Landing Page

- **Featured Articles**

Reference: Monocle

<img src="./media/image5.png"
style="width:5.05495in;height:2.90772in" />

---

Bootstrap 5 Grid System

<img src="./media/image6.png"
style="width:6.34066in;height:1.79075in" />

<img src="./media/image7.png"
style="width:6.34028in;height:3.01555in" />

<img src="./media/image8.png"
style="width:5.02198in;height:0.78211in" />

---

**Sample article page:** to add dynamism to the article—which remains
simple at its core—two continuous-loop carousels break up the written
text, showcasing scenes from the film being discussed.

Credit: <https://www.youtube.com/watch?v=KD1Yo8a_Qis>

<img src="./media/image9.png"
style="width:6.69306in;height:4.91875in" />

In the HTML, there are two identical containers placed side by side
inside a larger wrapper to create the continuous-loop effect:

<img src="./media/image10.png"
style="width:6.69306in;height:1.93403in" />

---

- **GIF video showing some scenes from the podcast**

Reference: <https://bl8dbook.com/bl8d-vol1>

<img src="./media/image11.png"
style="width:2.98424in;height:1.65934in" />

<img src="./media/image12.png"
style="width:6.69306in;height:3.46806in" />

---

- **Print magazine showcase**

Bootstrap 5 Carousel:
<https://www.w3schools.com/bootstrap5/bootstrap_carousel.php>

<img src="./media/image13.png"
style="width:6.69306in;height:4.17014in" />

---

- **Footer**

About us

Contact

Social media

e-mail

</div>

<div id="about-us" class="title-slide slide section level1">

# About us

The information is laid out in two columns, with the title and image on
one side and the text on the other. The left side remains fixed
(position: sticky) while the right side scrolls.

</div>

<div id="buy-the-issue-section"
class="title-slide slide section level1">

# Buy the Issue section

A minimal page presenting the issue details and a "Buy" button to
proceed to checkout.

</div>

<div id="cinebattiamo" class="title-slide slide section level1">

# “Cinebattiamo”

A map-style page categorizing articles into six main areas: music,
literature, psychology, philosophy, art, and video games. It maintains
Artesettima’s minimalist design while restructuring the content into a
more intuitive, organized and interactive user experience.

SVG line: <https://www.w3schools.com/graphics/svg_line.asp>

SVG rectangle: <https://www.w3schools.com/graphics/svg_rect.asp>

SVG text: <https://www.w3schools.com/graphics/svg_text.asp>

<img src="./media/image14.png"
style="width:6.69306in;height:2.16042in" />

To center the text and the rectangle at the height of the line, I asked
Gemini to create a formula for me that would simplify the process, which
otherwise would have been done by trial and error:

<img src="./media/image15.png"
style="width:4.09517in;height:2.4945in" />

---

**Sample category page:** “Cinema & Literature”. Built as a bento grid,
it arranges articles in an interlocking mosaic layout, featuring a title
search bar in the top right.

<img src="./media/image16.png"
style="width:4.34066in;height:2.68195in" />

Credit: <https://www.youtube.com/watch?v=v0o1kV-qfVI>

<img src="./media/image17.png"
style="width:6.69306in;height:2.17014in" />

I structured the layout using CSS: <img src="./media/image18.png"
style="width:3.0989in;height:2.34066in" />

</div>

<div id="editorial-statement" class="title-slide slide section level1">

# Editorial Statement

The information is laid out in two columns, with the title on one side
and the text on the other. The left side remains fixed (position:
sticky) while the right side scrolls.

</div>

<div id="archive" class="title-slide slide section level1">

# Archive

Reference: <https://sanrita.ca/en/playground>

<img src="./media/image19.png"
style="width:4.50983in;height:2.51648in" />

Pure CSS animation featuring 4 columns where portraits of famous
directors scroll automatically in a continuous loop: the first and third
columns scroll upwards, while the second and fourth scroll downwards.
Hovering over a column pauses its animation and scales up the hovered
director's image:

.scheda-regista:hover img {

transform: scale(1.04);

}

At the top left, there is a button to return to the homepage, and on the
top right, a search box.

<img src="./media/image20.png"
style="width:6.69306in;height:2.25694in" />

To create the infinite loop, I asked Gemini and learned that achieving
this effect requires setting a -50% translation, slowing down the
downward-scrolling columns, and using @keyframes to gradually change
from one set of CSS styles to another.

<https://share.gemini.google/J9K5u3cBVk57>

<img src="./media/image21.png"
style="width:2.71429in;height:1.49754in" />\
<img src="./media/image22.png"
style="width:3.03297in;height:2.36583in" />

</div>

<div id="newsletter-subscription"
class="title-slide slide section level1">

# Newsletter subscription

**Bootstrap 5 Forms:**
<https://www.w3schools.com/bootstrap5/bootstrap_forms.php>

<img src="./media/image23.png"
style="width:6.20206in;height:2.57143in" />

</div>

<div id="responsiveness" class="title-slide slide section level1">

# Responsiveness

**Archive section:** In the HTML, I included a single column
specifically for smartphones. On mobile devices, the regular columns are
hidden using display: none, and this single column appears instead.

<img src="./media/image24.png"
style="width:3.67673in;height:4.36264in" />

<img src="./media/image25.png" style="width:6.69306in;height:2.775in" />

---

**Bento-grid** (Cinema & Literature sample category page): through CSS,
I customized the page layout for smartphones (one column) and tablets
(two columns):

<img src="./media/image26.png"
style="width:3.10989in;height:1.78823in" />\
<img src="./media/image27.png"
style="width:1.46154in;height:3.6602in" />\
<img src="./media/image28.png"
style="width:1.93407in;height:2.36292in" />

---

**Featured Articles:** on mobile, the position: sticky effect would
cause the main article to scroll over the side cards, overlapping them,
so I set position: static inside a media query:

<img src="./media/image29.png"
style="width:2.54317in;height:1.48352in" />

---

**Some examples of smartphone responsiveness**

<img src="./media/example4.jpeg"
style="width:3.67673in;height:4.36264in" />

\

<img src="./media/example1.jpeg"
style="width:3.67673in;height:4.36264in" />

\

<img src="./media/example2.jpeg"
style="width:3.67673in;height:4.36264in" />

\

<img src="./media/example3.jpeg"
style="width:3.67673in;height:4.36264in" />

</div>

<div id="the-technology-used" class="title-slide slide section level1">

# The technology used

- **Content credit:** <https://artesettima.it/>

- **References:** <https://bl8dbook.com/bl8d-vol1>\
  <https://monocle.com/>\
  <https://sanrita.ca/en/playground>

- **Support materials:** <https://www.w3schools.com/>\

  Coding2GO Youtube channel (<https://www.youtube.com/@coding2go>)

- **AI**: Artificial intelligence (Gemini) was used to debug the code
  whenever I couldn't spot an error, as well as in specific situations
  such as learning how to create the infinite loop in the archive
  section and assisting with defining the SVG coordinates in the
  “Cinebattiamo” section.

- **Fonts**: API Google Fonts
  (<https://developers.google.com/fonts?hl=it>)

- **Official Bootstrap 5 JavaScript code**:
  <https://getbootstrap.com/docs/5.3/getting-started/introduction/>

</div>

<div id="long-term-plans" class="title-slide slide section level1">

# Long-term plans

- Newsletter updates

- ArteSettima follows cinema’s major annual events, such as the Venice
  Film Festival and many more. Consequently, the website requires
  seasonal updates tailored to each event.

Example of a dedicated section added for ArteSettima Fest 2026
(currently hidden with display: none):

<img src="./media/image30.png"
style="width:5.56771in;height:2.92308in" />

<img src="./media/image31.png"
style="width:6.69306in;height:1.16667in" />

<img src="./media/image32.png"
style="width:2.98901in;height:1.32482in" />

These can be updated with each year’s specific dates and names and made
visible while the event is taking place.

</div>

<div id="lessons-learnt-in-the-development"
class="title-slide slide section level1">

# Lessons learnt in the development

- **@keyframes** rule is used to create an animation by gradually
  changing from one set of CSS styles to another. 

- **Infinite loop carousel animation:** by duplicating the content in
  the HTML, stopping the scroll at -50% brings the identical second half
  into the exact starting position, allowing the animation to reset to
  0% without any visible jump and creating the illusion of an infinite
  loop.

- To create a **bento-grid**

- To create smooth transitions between web pages

@view-transition {\
navigation: auto;\
}

- **SVG**

- If you overwrite an already defined rule, the one written lower down
  in the CSS will count.

- Always order max-width media queries from largest to smallest so that
  smaller screen rules come later, avoiding to be overwritten by larger
  screen rules.

</div>

<div id="future-improvements" class="title-slide slide section level1">

# Future improvements

Designing a dedicated mobile SVG for the CineBattiamo map, optimized for
portrait orientation.

Current view of the map on a smartphone in portrait orientation:

<img src="./media/future-improvements.jpeg"
style="width:3.67673in;height:4.36264in" />

</div>
