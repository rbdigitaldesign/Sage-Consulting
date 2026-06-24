# Sage Consultancy Website

This is a high-performance Next.js application built for Sage Consultancy. It features a segmented user experience tailored for Startups, Not-For-Profits (NFPs), and Corporate clients interested in social impact.

## 🚀 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit) (Google Gemini)
- **Database/Backend**: [Firebase Firestore](https://firebase.google.com/docs/firestore)
- **Email**: [Resend](https://resend.com/)
- **Analytics**: Google Analytics 4

## 🛠️ Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory and add the following keys:
   - `RESEND_API_KEY`: Your Resend API key.
   - `NEXT_PUBLIC_RESEND_EMAIL_TO`: The destination email for contact forms.
   - `RECAPTCHA_SECRET_KEY`: Google reCAPTCHA v3 secret key.
   - `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`: Google reCAPTCHA v3 site key.
   - `GOOGLE_GENAI_API_KEY`: API key for Gemini AI.

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:9002`.

## 📦 Deployment

This project is optimized for **Firebase App Hosting**. 

1. Ensure the `apphosting.yaml` and `firebase.json` files are configured.
2. Connect your GitHub repository to Firebase App Hosting in the Firebase Console.
3. Deployments will trigger automatically on every push to your main branch.

## 📄 License

© 2024 Sage Consultancy. All rights reserved.