# Connecting the forms to a Google Sheet

About ten minutes, once. A computer is easier; on a phone, use the browser and ask it for the desktop website. Never commit the Sheet's address or anything in it. The script's address is public by nature: it can only add messages, not read them.

1. Open https://script.google.com in the browser, signed in to the Google account that should receive the messages, and press **New project**.
2. Replace the code there with all of [`inbox.gs`](inbox.gs) and save. GitHub has a button that copies the whole file.
3. Choose `setup` next to **Run** and press **Run**. Google asks for permission to use your Sheets and to send email as you. Because it is your own script, Google warns that it is not verified: **Advanced > Go to … > Allow**. Your Google Drive now has a new Sheet, "Website inbox", with a tab "Inbox". Do not share it.
4. **Deploy > New deployment**, type **Web app**. Execute as: **Me**. Who has access: **Anyone**. Press **Deploy**.
5. Copy the web app address, which ends in `/exec`, into `form_url` in `content/words/site.yml`, or give it to Claude.
6. Send one message through the contact form, and check that it arrives in the Sheet and by email.

After a change in `inbox.gs`, paste it again and use **Deploy > Manage deployments > Edit > New version**, so that the address stays the same.

## In the Sheet

- You can move columns and add your own, but keep the names in the first row and the name of the tab.
- "Spam?" in the column Stage marks doubtful messages. They come without an email, so look through them now and then.
- At most 30 messages an hour are accepted. After that, visitors are asked to try again or to use LinkedIn.

## Safety

- The script can only add rows and send an email to its owner. It answers with yes or no, and shows nothing from the Sheet.
- A visitor's text is stored as text, never run as a formula, and the email is plain text. Nothing visitors write appears on the website.
- What strangers write is still not to be trusted: do not open links or attachments just because the email comes from your own address.
- Protect the Google and GitHub accounts with two-step verification: whoever gets into them gets everything.
- To stop the forms at once: **Deploy > Manage deployments > Archive**. Visitors are then pointed to LinkedIn.
