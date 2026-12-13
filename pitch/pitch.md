
    
# ARTESETTIMA 

ArteSettima is an independent film criticism magazine founded in 2016 as an online publication, which has grown over time into a multidisciplinary cultural ecosystem.

# Weaknesses of the website

- Neglected

- Oudated

- Chaotic and overwhelming layout

- Low-resolution imagery

![](./media/image1.png){width="2.300197944006999in" height="1.8536581364829396in"}

- No dedicated print magazine showcase and purchase funnel

- Low interactivity

- No newsletter sign-up

# Refactoring goals

- **Increase website interactivity:** Since the platform neither sells physical goods like a traditional e-commerce site nor publishes breaking news like conventional news outlets, it is crucial to give users compelling reasons to return.

- **Add missing key sections** (print magazine showcase with purchase options, newsletter subscription form).

- **Reorganize content architecture:** Restructure the layout to make navigation more intuitive, user-friendly, and visually appealing.

# Project Structure 

**Color Scheme:**

![](./media/image2.png){width="1.5923272090988627in" height="1.2764227909011374in"}![](./media/image3.png){width="1.6277777777777778in" height="1.2681102362204724in"}![](./media/image4.png){width="1.5982797462817149in" height="1.276045494313211in"}

**Sections**:

- Landing page

  - Header

  - Featured Articles

  - GIF video showing some scenes from the podcast

  - Print magazine showcase

  - Footer

- About us

- Buy the Issue section

- "Cinebattiamo": a space exploring the dialogue between cinema and the other arts.

- Editorial Statement

- Archive: a section where you can search for specific articles by director.

- Newsletter subscription

# Landing Page

- **Featured Articles**

Reference: Monocle

![](./media/image5.png){width="5.054945319335083in" height="2.9077209098862644in"}

\-\--

Bootstrap 5 Grid System

![](./media/image6.png){width="6.340659448818897in" height="1.7907524059492563in"}

![](./media/image7.png){width="6.340277777777778in" height="3.0155457130358707in"}

![](./media/image8.png){width="5.0219783464566925in" height="0.7821117672790902in"}

\-\--

**Sample article page:** to add dynamism to the article---which remains simple at its core---two continuous-loop carousels break up the written text, showcasing scenes from the film being discussed.

Credit: <https://www.youtube.com/watch?v=KD1Yo8a_Qis>

![](./media/image9.png){width="6.6930555555555555in" height="4.91875in"}

In the HTML, there are two identical containers placed side by side inside a larger wrapper to create the continuous-loop effect:

![](./media/image10.png){width="6.6930555555555555in" height="1.9340277777777777in"}

\-\--

- **GIF video showing some scenes from the podcast**

Reference: <https://bl8dbook.com/bl8d-vol1>

![](./media/image11.png){width="2.984241032370954in" height="1.6593405511811024in"}

![](./media/image12.png){width="6.6930555555555555in" height="3.4680555555555554in"}

\-\--

- **Print magazine showcase**

Bootstrap 5 Carousel: <https://www.w3schools.com/bootstrap5/bootstrap_carousel.php>

![](./media/image13.png){width="6.6930555555555555in" height="4.170138888888889in"}

\-\--

- **Footer**

About us

Contact

Social media

e-mail

# About us

The information is laid out in two columns, with the title and image on one side and the text on the other. The left side remains fixed (position: sticky) while the right side scrolls.

# Buy the Issue section

A minimal page presenting the issue details and a \'Buy\' button to proceed to checkout.

# "Cinebattiamo"

A map-style page categorizing articles into six main areas: music, literature, psychology, philosophy, art, and video games. It maintains Artesettima's minimalist design while restructuring the content into a more intuitive, interactive user experience.

SVG line: <https://www.w3schools.com/graphics/svg_line.asp>

SVG rectangle: <https://www.w3schools.com/graphics/svg_rect.asp>

SVG text: <https://www.w3schools.com/graphics/svg_text.asp>

![](./media/image14.png){width="6.6930555555555555in" height="2.160416666666667in"}

To center the text and the rectangle at the height of the line, I asked Gemini to create a formula for me that would simplify the process, which otherwise would have been done by trial and error:

![](./media/image15.png){width="4.095172790901137in" height="2.494504593175853in"}

\-\--

**Sample category page:** "Cinema & Literature". Built as a bento grid, it arranges articles in an interlocking mosaic layout, featuring a title search bar in the top right.

![](./media/image16.png){width="4.340659448818897in" height="2.681948818897638in"}

Credit: <https://www.youtube.com/watch?v=v0o1kV-qfVI>

![](./media/image17.png){width="6.6930555555555555in" height="2.170138888888889in"}

I structured the layout using CSS: ![](./media/image18.png){width="3.0989009186351706in" height="2.3406594488188976in"}

# 

# Editorial Statement

The information is laid out in two columns, with the title on one side and the text on the other. The left side remains fixed (position: sticky) while the right side scrolls.

# Archive

Reference: <https://sanrita.ca/en/playground>

![](./media/image19.png){width="4.509829396325459in" height="2.516482939632546in"}

Pure CSS animation featuring 4 columns where portraits of famous directors scroll automatically in a continuous loop: the first and third columns scroll upwards, while the second and fourth scroll downwards. Hovering over a column pauses its animation and scales up the hovered director\'s image:

.scheda-regista:hover img {

transform: scale(1.04);

}

At the top right, there is a button to return to the homepage, and on the top left, a search box.

![](./media/image20.png){width="6.6930555555555555in" height="2.2569444444444446in"}

To create the infinite loop, I asked Gemini and learned that achieving this effect requires setting a -50% translation, slowing down the downward-scrolling columns, and using \@keyframes to gradually change from one set of CSS styles to another.

<https://share.gemini.google/J9K5u3cBVk57>

![](./media/image21.png){width="2.7142858705161856in" height="1.4975360892388452in"}![](./media/image22.png){width="3.0329669728783903in" height="2.3658278652668416in"}

# Newsletter subscription

**Bootstrap 5 Forms:** <https://www.w3schools.com/bootstrap5/bootstrap_forms.php>

![](./media/image23.png){width="6.202061461067367in" height="2.5714293525809273in"}

# Responsiveness

**Archive section:** In the HTML, I included a single column specifically for smartphones. On mobile devices, the regular columns are hidden using display: none, and this single column appears instead.

![](./media/image24.png){width="3.6767311898512687in" height="4.362636701662292in"}

![](./media/image25.png){width="6.6930555555555555in" height="2.775in"}

\-\--

**Bento-grid** (Cinema & Literature sample category page): through CSS, I customized the page layout for smartphones (one column) and tablets (two columns):

![](./media/image26.png){width="3.109890638670166in" height="1.788234908136483in"}![](./media/image27.png){width="1.4615387139107612in" height="3.6602001312335957in"}![](./media/image28.png){width="1.9340660542432195in" height="2.362924321959755in"}

\-\--

**Featured Articles:** on mobile, the position: sticky effect would cause the main article to scroll over the side cards, overlapping them, so I set position: static inside a media query:

![](./media/image29.png){width="2.5431725721784777in" height="1.4835170603674541in"}

# The technology used 

**Content credit:** <https://artesettima.it/>

**References:**

<https://bl8dbook.com/bl8d-vol1>

<https://monocle.com/>

<https://sanrita.ca/en/playground>

**Support materials:**

<https://www.w3schools.com/>

Coding2GO Youtube channel (<https://www.youtube.com/@coding2go>)

**AI**: Artificial intelligence (Gemini) was used to debug the code whenever I couldn\'t spot an error, as well as in specific situations such as learning how to create the infinite loop in the archive section and assisting with defining the SVG coordinates in the "Cinebattiamo" section.

**Fonts**: API Google Fonts (<https://developers.google.com/fonts?hl=it>)

**Official Bootstrap 5 JavaScript code**: <https://getbootstrap.com/docs/5.3/getting-started/introduction/>

# Long-term plans

- Newsletter updates

- ArteSettima follows cinema's major annual events, such as the Venice Film Festival and many more. Consequently, the website requires seasonal updates tailored to each event.

Example of a dedicated section added for ArteSettima Fest 2026 (currently hidden with display: none):

![](./media/image30.png){width="5.5677099737532805in" height="2.9230763342082238in"}

![](./media/image31.png){width="6.6930555555555555in" height="1.1666666666666667in"}

![](./media/image32.png){width="2.9890113735783026in" height="1.3248239282589676in"}

These can be updated with each year's specific dates and names and made visible while the event is taking place.

# Lessons learnt in the development

- **\@keyframes** rule is used to create an animation by gradually changing from one set of CSS styles to another. 

- **Infinite loop carousel animation:** by duplicating the content in the HTML, stopping the scroll at -50% brings the identical second half into the exact starting position, allowing the animation to reset to 0% without any visible jump and creating the illusion of an infinite loop.

- To create a **bento-grid**

- To create smooth transitions between web pages

\@view-transition {

navigation: auto;

}

- **SVG**
