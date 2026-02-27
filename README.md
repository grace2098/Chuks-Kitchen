Chuks Kitchen – Food Ordering System
Overview
Chuks Kitchen is a responsive multi-page food ordering web application built using HTML, CSS, and JavaScript. The system allows users to browse meals, view detailed information in fullscreen modals, add items to cart, and simulate a complete checkout process.



Live Demo
[https://chuks-kitchen-two.vercel.app/]


Features
1-Onboarding page with navigation flow
2-Home page with Popular and Chef sections
3-Fullscreen modal for food details
4-Add to Cart functionality
5-Cart persistence using LocalStorage
6-Order summary page
7-Simulated checkout process
8-Responsive design
Technologies Used
HTML5: Used to structure the multi-page application and ensure semantic, accessible content organization.
CSS3: Used for responsive layout design, Flexbox/Grid positioning, and implementing a consistent UI based on the Figma design.
JavaScript (Vanilla JS):Vanilla JavaScript was chosen instead of a framework to demonstrate strong foundational frontend skills and direct DOM manipulation.
LocalStorage API


Project Structure
1-index.html (Onboarding) / Sign-in / Sign-up
2-home.html
3-explore.html
4-order.html
5-css/
6-js/


Key Files & Purpose
index.html
Entry point of the application (onboarding page).
Handles initial navigation into the system.
explore.html
Displays available food items and implements dynamic modal rendering for detailed viewing and cart addition.
order.html
Displays items stored in LocalStorage and calculates order totals and simulates payment process and handles order confirmation.
scripts/
Contains JavaScript files responsible for:
Modal logic
Cart management
Checkout simulation
styles/
Contains page-specific styling for layout and responsiveness.


How It Works
User starts from onboarding. At this point they have the options to sign-in/sign-up or they can start their order by clicking the start order button.
Then they navigates to Home.
Views food details via modal by clcking the chefs special card.
Adds items to cart.
Same logic is applied in the explore page.
Proceeds to checkout, from the my orders page.
Completes simulated payment.


Design Interpretation
The Figma design was interpreted and translated into a functional multi-page web application using HTML, CSS, and JavaScript.
Where design details were unclear or repetitive, modal-based rendering was used instead of creating multiple separate pages. This approach reduced redundancy and improved user experience while maintaining the intended flow of the design.
Some layout adjustments were made to improve usability and logical navigation flow. For example:
Modal popups were used for detailed food descriptions instead of separate static pages.
Page transitions were structured to simplify user interaction.
Certain sections were consolidated to maintain consistency and reduce duplication.
The final implementation preserves the overall visual hierarchy and user journey of the original design while optimizing structure and maintainability.


Assumptions
Payment processing was simulated as no backend integration was required.
User authentication was simplified due to scope limitations.
Some layout spacing and alignment were adjusted where design specifications were unclear.

Limitations
Search functionality was not implemented due to time constraints.
Some image responsiveness may require further refinement across all breakpoints.
No backend integration; data persistence is handled using LocalStorage only.