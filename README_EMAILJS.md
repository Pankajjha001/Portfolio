EmailJS setup guide

Follow these steps to get the contact form sending real emails.

1. Create an EmailJS account
   - Visit https://www.emailjs.com/ and sign up (free tier available).

2. Add an email service
   - In the EmailJS dashboard go to "Email Services" -> Add new service.
   - Follow the instructions to connect Gmail (they provide OAuth or SMTP options). If connecting Gmail, you may need to allow less secure apps or create an app password depending on your account security.

3. Create an email template
   - In EmailJS dashboard go to "Email Templates" -> Create new template.
   - In the template body include the variables we send from the app:
     - {{from_name}}
     - {{from_email}}
     - {{message}}
     - {{to_email}}
   - Example template body:
     ````text
     You have a new message from {{from_name}} ({{from_email}}):

     {{message}}
     ````

4. Note your IDs & keys
   - After creating the service and template, copy the following values from the EmailJS dashboard:
     - Service ID (e.g. service_xxx)
     - Template ID (e.g. template_xxx)
     - Public (user) key

5. Add env vars to the project
   - Open the project's `.env` file (created at project root). Replace the placeholder values with the real ones:
     ```
     VITE_EMAILJS_SERVICE_ID=service_xxx
     VITE_EMAILJS_TEMPLATE_ID=template_xxx
     VITE_EMAILJS_PUBLIC_KEY=public_xxx
     ```
   - Save the file. Make sure `.env` is listed in `.gitignore` (the project already ignores it).

6. Restart the dev server
   - Vite only picks up env vars at start. Stop any running dev server and start again:
     ```bash
     npm run dev
     ```

7. Test the form
   - Open the app in the browser and submit the contact form.
   - Open browser devtools Console and watch for these debug messages (the code logs them):
     - "EmailJS initialized"
     - "EmailJS config present: { hasService: true, hasTemplate: true, hasKey: true }"
     - "EmailJS send success" or "Email send failed" with the error

Troubleshooting
- If the console shows some keys as missing, ensure `.env` contains the values and the dev server was restarted.
- If EmailJS returns an error, common causes:
  - Wrong service/template/public key
  - Template variables in EmailJS not matching the ones sent by the app
  - Email service (Gmail) not fully authorized — check the EmailJS service configuration

Security note
- Do not commit `.env` to git. Keep API keys private.

If you want, I can instead implement a server-side endpoint (Netlify/Vercel function or simple Node route) to send emails without exposing keys to the client. Tell me where you plan to host if you'd like that option.
