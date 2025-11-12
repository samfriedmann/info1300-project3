# Project 3, Milestone 1: Design Journey

[← Table of Contents](design-journey.md)


> **Replace ALL _TODOs_ with your work.** (There should be no TODOs in the final submission.)
>
> Be clear and concise in your writing. Bullets points are encouraged.
>
> Place all design journey images inside the "design-plan" folder and then link them in Markdown so that they are visible in Markdown Preview.
>
> **Everything, including images, must be visible in _Markdown: Open Preview_.** If it's not visible in the Markdown preview, then we can't grade it. We also can't give you partial credit either. **Please make sure your design journey should is easy to read for the grader;** in Markdown preview the question _and_ answer should have a blank line between them.


## Project
> Which project will you add interactivity to enhance the site's functionality?

Project 2


## Audience's Goals
> List the audience's goals that you identified in Project 1 or 2.
> Simply list each goal. No need to include the "Design Ideas and Choices", etc.
> You may adjust the goals if necessary.

1. Find essential event information: Access details like event schedules, vendor locations, parking guides, and ticket prices quickly and easily.
2. Plan their visit: Use the site to map out activities, discover special offers, and learn about food, entertainment, and amenities.
3. Stay updated during the event: Look for real-time updates, interactive maps, and quick answers to on-site needs like restroom locations or pop-up events.

I have adjusted the goals slightly from Project 2 based on further analysis to make them more specific and focused on the audience's needs.


## Modal Interactivity Brainstorm
> Using the audience goals you identified, brainstorm possible options for **modal** interactivity to enhance the functionality of the site while also assisting the audience with their goals.
> Briefly explain each idea and provide a brief rationale for how the interactivity enhances the site's functionality for the audience. (1 sentence)
> Note: You may find it easier to sketch for brainstorming. That's fine too. Do whatever you need to do to explore your ideas.

1. Interactive Map: Ability to click the map to open a full-screen modal with a zoomable, clickable map showing vendor locations, restrooms, and amenities for easy navigation.
2. Event schedule viewer: A "View Schedule" button opens a modal displaying an interactive schedule filtered by activity type and time, helping attendees plan their day.
3. Vendor details popup: Clicking on a vendor name or thumbnail opens a modal with product highlights, photos, and links, enabling attendees to explore vendors in more detail.


## Interactivity Design Ideation
> Explore the possible design solutions for the interactivity.
> Sketch at least two iterations of the modal and at least two iterations of the hamburger menu interactivity.
> Annotate each sketch explaining what happens when a user takes an action. (e.g. When user clicks this, something else appears.)
> Do not include HTML/CSS annotations in your sketches!

![](pics/design1.PNG)
![](pics/design2.PNG)
![](pics/design3.PNG)
![](pics/design4.PNG)


## Final Interactivity Design Sketches
> Create _polished_ design sketch(es) (it's still a sketch, but with a little more care taken to communicate ideas clearly to the graders) to plan your interactivity.
> **Sketch out the entire page where your interactivity will go.**
> Include your interactivity to the sketch(es).
> Add annotations to explain what happens when the user takes an action.
> Include as many sketches as necessary to communicate your design (ask yourself, could another 1300 take these sketches an implement my design?)

**Modal design sketches:**

![](pics/design3.PNG)
![](pics/design4.PNG)

**Hamburger drop-down navigation menu design sketches:**

![](pics/design1.PNG)


## Interactivity Rationale
> Describe the purpose of your proposed interactivity.
> Provide a brief rationale explaining how your proposed interactivity addresses the goals of your site's audience.
> This should be about a paragraph. (2-3 sentences)

The purpose of the map interactivity is to help users easily navigate the festival by clicking on a smaller map image to open a full-screen, interactive map. This allows attendees to quickly locate vendors, restrooms, stages, and other amenities, reducing confusion and improving their experience. By making the map easy to access and use, the interactivity supports the audience's goal of finding information and navigating the festival efficiently.


## Interactivity Planning Sketches
> Produce planning sketches that include all the details another 1300 student would need to implement your interactivity design.
> Your planning sketches should include _all_ HTML elements needed for the interactivity; _annotations_ for the element types, their unique IDs, and CSS classes; and lastly the initial CSS classes.
> This is asking you to create a planning sketch like the one we did during the in-class activity.

**Modal planning sketches:**

![](pics/plan-modal1.png)
![](pics/plan-modal2.png)

**Hamburger drop-down navigation menu planning sketches:**

![](pics/planning.png)


## Interactivity Pseudocode Plan
> Write your interactivity pseudocode plan here.
> Pseudocode is not JavaScript. Do not put JavaScript code here.

**Modal pseudocode:**

> Pseudocode to open the modal:

```
when the map image is clicked:
  make the modal visible
  load the interactive map into the modal
  apply a dimming effect to the rest of the page
```

> Pseudocode to close the modal:

```
when the close button is clicked:
  hide the modal
  remove the dimming effect from the rest of the page
```

**Hamburger menu pseudocode:**

> Pseudocode to show/hide (toggle) the navigation menu (narrow screens) when the hamburger button is clicked:

```
when the hamburger button is clicked:
  if the navigation menu is hidden:
    show the navigation menu
  else:
    hide the navigation menu
```

> Media queries are prohibited to show/hide the hamburger menu for this assignment.
> (I want you to demonstrate the interactivity learning objectives we covered in class.)
> If the browser window is narrow when the page loads, the hamburger button should be visible and the navigation should be hidden.
> If the browser window is wide when the page loads, the hamburger menu should not be visible.
> Complete the pseudocode to show/hide (toggle) the navigation on page load:

```
on page load (ready):
  if window is narrow:
    hide the navigation menu and show the hamburger button
   else if window is wide:
    show the navigation menu and hide the hamburger button
```

> If the browser window is resized from wide to narrow, the hamburger menu should become visible and the navigation should be hidden.
> If the browser window is resized from narrow to wide, the hamburger menu should become hidden and the navigation should be visible.

```
on window resize:
  if window is narrow:
    hide the navigation menu and show the hamburger button
  else if window is wide:
    show the navigation menu and hide the hamburger button
```


## References

### Collaborators
> List any persons you collaborated with on this project.

None


### Reference Resources
> Did you use any resources not provided by this class to help you complete this assignment?
> List any external resources you referenced in the creation of your project. (i.e. W3Schools, StackOverflow, Mozilla, etc.)
>
> List **all** resources you used (websites, articles, books, etc.), including generative AI.
> Provide the URL to the resources you used and include a short description of how you used each resource.


- UI Patterns: https://ui-patterns.com
  - Used to reference common UI patterns in web design
- W3Schools: https://www.w3schools.com/
  - Used for refreshing HTML and CSS knowledge
- Mozilla Developer Network: https://developer.mozilla.org/
  - Used for guidance on web design/development techniques
- Downtown Ithaca: https://www.downtownithaca.com/apple-harvest-festival/
  - Used for reference


[← Table of Contents](design-journey.md)
