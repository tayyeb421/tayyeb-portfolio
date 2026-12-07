# MD Tayyeb Hussain — Hardware & Embedded Systems Portfolio

A responsive single-page portfolio for an Electronics & Communication Engineering student, customised around hardware development, embedded systems, PCB design and digital logic.

## Project structure

```text
tayyeb-hardware-portfolio/
├── index.html
├── style.css
├── script.js
├── api/
│   └── contact.js
├── assets/
│   └── MD-Tayyeb-Hussain-Resume.pdf
├── package.json
└── README.md
```

## Run locally

1. Extract the ZIP file.
2. Open the `tayyeb-hardware-portfolio` folder in VS Code.
3. Start `index.html` using the Live Server extension, or serve this folder with any local static web server.
4. The resume download, theme toggle, mobile navigation and page animations work in the local preview.

The contact form requires the serverless API to be deployed and configured. It will show a direct-email fallback when the API is unavailable.

## Deploy with Vercel (for the contact form)

1. Push this folder to a GitHub repository and import that repository into Vercel.
2. In Vercel Project Settings → Environment Variables, add:
   - `RESEND_API_KEY` — your Resend API key.
   - `CONTACT_TO_EMAIL` — `tayyeb81.ece@gmail.com` (optional; this is already the default).
   - `RESEND_FROM_EMAIL` — a sender address on a domain verified with Resend (recommended; otherwise the code uses Resend's onboarding sender for testing).
3. Redeploy the project after adding the environment variables.

The included `api/contact.js` uses the Resend email API. Do not put API keys in `index.html`, `script.js`, or any other browser-side file.

## Personalise before publishing

- Check the phone number and email shown in `index.html`.
- The GitHub buttons link to `https://github.com/tayyeb421`, using the profile URL present in the supplied CV. Change it if you later publish a dedicated HandControlBot repository.
- Replace `assets/MD-Tayyeb-Hussain-Resume.pdf` whenever you update your CV; keep the same filename or update the link in `index.html`.
- Verify the internship/course dates and project details before publishing.

## Included portfolio content

- B.Tech Electronics & Communication Engineering, Haldia Institute of Technology (2023–2027)
- HandControlBot: Arduino UNO, ADXL335, RF module, L293D and BO motors
- India Space Lab Winter Internship Technical Training Program
- NIELIT Calicut Embedded for Beginners course and IEEE workshop
- Embedded systems, hardware/PCB, programming/RTL and electronics fundamentals
