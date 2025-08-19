# **App Name**: SkyWise

## Core Features:

- Signup: Signup page with fields for username, email, and password.
- Login: Login page with fields for username and password.
- Authentication: Authentication requests to the Django backend using provided endpoints (signup to http://127.0.0.1:8000/api/register/, login to http://127.0.0.1:8000/api/login/).
- Token Storage: Store JWT token in localStorage upon successful login for subsequent authorized requests.
- Prediction Form: Protected flight fare prediction form with dropdowns for airline, origin, destination, departure/arrival times, trip duration, and restricted date selection.
- Fare Prediction: Fare prediction requests to the backend endpoint (http://127.0.0.1:8000/api/predict/) with the stored JWT token in the Authorization header.
- Fare Display: Display predicted flight fare in a styled card upon receiving response from backend.

## Style Guidelines:

- Primary color: A soft sky blue (#87CEEB) to evoke a sense of travel and openness.
- Background color: A very light, desaturated blue (#F0F8FF) for a calm and airy feel.
- Accent color: A warm orange (#FFA500) to highlight interactive elements and call-to-actions.
- Body and headline font: 'PT Sans', a modern, friendly, and versatile sans-serif font suitable for both headlines and body text.
- Use simple, line-style icons to represent different aspects of the app, such as airplanes, destinations, and user profiles.
- Implement a clean, responsive layout that adapts to various screen sizes.
- Incorporate subtle animations on button hovers and transitions between pages to enhance user experience.