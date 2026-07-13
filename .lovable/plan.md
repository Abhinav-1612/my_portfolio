Integrate EmailJS into the contact form so submissions arrive in your Gmail inbox.

## Changes
1. Install `@emailjs/browser` package.
2. Update the contact form in `src/routes/index.tsx`:
   - Wire form fields (name, email, message) to React state.
   - On submit, call `emailjs.send()` with your Service ID `service_u41mkqi`, Template ID `template_gair1tg`, and Public Key `i_1RmReUqTn390Axt`.
   - Show sending / success / error states with a toast or inline message.
   - Reset form on success; keep the futuristic styling intact.

## Note on credentials
EmailJS public keys are safe to include in client code (that's how EmailJS works), so I'll hardcode them directly — no secrets setup needed.

## Template variable names
EmailJS templates read variables like `{{from_name}}`, `{{from_email}}`, `{{message}}`. I'll send `from_name`, `from_email`, `message`, and `reply_to`. If your template uses different variable names, tell me and I'll adjust.
