# FlowPilot CRM 1.6.1 release checklist

## Local release checks

- Extract the source archive into a clean directory. Run `npm ci` and `npm run verify` using an isolated MongoDB replica set.
- Run `npm audit` and `npm audit --omit=dev`.
- Start the production build and test the landing page, each demo role, responsive views and keyboard navigation.
- Check the submission gallery for consistent 1280 × 720 widescreen PNGs and a separate 1080 × 1080 landing PNG.

## Before resubmission

- Deploy this release to the live demo and check the public landing page in a signed-out browser. Use the landing page URL as the listing’s Live Demo link.
- Open Live Demo from the landing page to enter the sample workspace. Use Sign in from a fresh session to check the three demo roles.
- Upload the cover first, then the matching widescreen screenshots. Upload the square image in the separate landing image slot.
- Confirm that listing copy, seller details, support and legal information reflect the deployment. Review the seller agreement shown during submission.
- Compare the saved listing preview against the [release gallery](marketplace-assets/vibe96-v1.6) and check the Live Demo link before submitting the source ZIP.

See AUDIT_REPORT.md for the Docker installation check. Real-inbox recovery requires verification with the configured sender.
