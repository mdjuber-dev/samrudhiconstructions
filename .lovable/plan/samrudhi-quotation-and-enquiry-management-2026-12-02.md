# Samrudhi quotation and enquiry management

## Customer quotation form
- Remove the temporary red warning and make the homepage form submit real project enquiries.
- Validate name, phone, email, location, plot size, construction type, floors, and optional budget in the browser and again before storage.
- Save each accepted enquiry with a unique reference and `New` status. Show success only after the database confirms the save; provide a WhatsApp follow-up with the submitted details.
- Prevent accidental double-submit/retries and bot-form submissions with a honeypot and safe retry handling. The user chose not to add a custom request cap.

## Administrator enquiries
- Add a secure sign-in entry and protected Enquiries screen with customer/project details, budget, date, and follow-up status.
- Support only the requested statuses: New, Contacted, Quotation Sent, Converted, and Closed.
- Keep enquiry records private and require a separately assigned administrator role for viewing or changing records.
- The first administrator's email has not been supplied; build the protected screen, but leave role assignment and signed-in admin verification pending until that email arrives.

## Uploaded services brief
- Standardize the service-card actions across the current service list: Explore More, Get a quotation, WhatsApp Enquiry, and Call Samrudhi.
- Link actions to the correct service page, homepage quotation form, pre-filled WhatsApp message, and company phone number.

## Verification
- Test validation and status rules, submit one real test enquiry, confirm it appears in the database with its reference, and remove only that test row.
- Verify the public form and WhatsApp follow-up in the browser. Verify admin screens once the first administrator can sign in.
- Inspect current preview diagnostics and preserve the existing Samrudhi visual system.

## Technical details
- The connected Lovable Cloud backend is healthy but has no existing public application tables. Add an enquiry table and a separate administrator-role table with restricted access.
- Public submissions go through a validated server function and a database-owned insert operation; anonymous callers cannot read lead records. Authenticated admin reads and status updates use server-side role checks.
- No email-sending domain is configured; do not promise or wire owner email notifications.