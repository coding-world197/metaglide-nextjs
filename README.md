# MetaGlide Marketing – Next.js website + admin dashboard

## Run on your computer
1. Install Node.js 18 or newer.
2. In this folder: `npm install` then `npm run dev`
3. Website: http://localhost:3000   Admin: http://localhost:3000/admin
   Login details are in `.env.local` (ADMIN_EMAIL / ADMIN_PASSWORD). Please change the password.

## What you can edit in /admin
Website text (headline, intro, contact details, WhatsApp button), Services, Our Work (upload images), FAQ, and read messages sent from the contact form.

## Put it online (Vercel is easiest)
1. Upload this folder to GitHub and import it in Vercel.
2. In Vercel > Settings > Environment Variables add: ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET (long random text).
3. Create a free Redis database at upstash.com and add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.
   Without it, edits and messages are NOT saved on Vercel (its disk is temporary). On your own computer or a VPS they are saved in /data automatically.

## Posts (new)
In /admin open the **Posts** tab: press "+ New post", write the title and text, optionally add an image, tick "Published" and press "Save posts". The latest 3 appear in a "Latest updates" section on the home page and all of them on /blog. Untick "Published" to hide a post.

## Email alerts with Resend (new)
Every message sent from the contact form is saved in /admin > Messages AND emailed to you.
1. Sign up at resend.com **with metaglidemarketing@gmail.com** and create an API key.
2. Add `RESEND_API_KEY` in your hosting environment variables (and redeploy). Optional: `CONTACT_TO`, `CONTACT_FROM`.
3. Until you verify your own domain in Resend, the free test sender `onboarding@resend.dev` can only email the address you signed up with, which is exactly what you need here.
Replying to the email answers the visitor directly (Reply-To is set to their email).
