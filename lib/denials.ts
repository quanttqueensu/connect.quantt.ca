/**
 * Refusal messages, keyed by an opaque code.
 *
 * The banner in components/Notice.tsx is part of the hub's own trusted
 * chrome, so it must never render text an attacker can put in the URL. A
 * crafted link such as /profile?denied=Email+your+resume+to+attacker@x would
 * otherwise render as a hub instruction on an authenticated page. Actions
 * therefore pass a code and the copy lives here; an unrecognised code
 * renders nothing at all.
 *
 * Kept as a plain .ts module (no JSX) so it can be imported from
 * node-environment code -- lib/actions/deny.ts and the vitest suite in
 * tests/rls -- without dragging in a React component module.
 */
const MESSAGES = {
  // lib/actions/posts.ts
  post_url_invalid:
    "That external listing URL isn't valid. Use a full http:// or https:// web address, or leave it blank.",
  post_term_fields_required:
    "In-app jobs need a role type, term season, and term year. Add an external listing URL instead if you want to link out.",
  post_job_link_url_required:
    "A job link needs an external listing URL. Add one, or post it as a job to take applications through Connect.",
  post_close_not_yours:
    "That post could not be closed. It belongs to another firm, or it has been removed.",
  post_close_missing:
    "That post could not be closed. It no longer exists.",
  post_close_forbidden:
    "You do not have permission to close posts.",
  comment_invalid:
    "That comment was not posted. Write something first, and keep it under 4,000 characters.",
  post_invalid:
    "That post was not published. Give it a title and a body, and keep them to a reasonable length.",
  post_kind_forbidden:
    "Your current sponsorship does not include that kind of posting. Choose another type, or ask a QUANTT exec.",
  post_quota_reached:
    "You already have the maximum number of open in-app jobs for your tier. Close one first, or ask a QUANTT exec about upgrading.",
  post_save_failed:
    "That post could not be published. Check the details and try again, or ask a QUANTT exec.",

  // lib/actions/applications.ts
  application_document_invalid: "That document could not be used. Upload a PDF under 5 MB, or replace the saved file in your profile.",
  application_documents_unavailable: "Your profile documents could not be loaded. Try again.",
  application_resume_required: "Add a resume to your profile or upload one for this application.",
  profile_document_invalid: "Upload a PDF under 5 MB for your resume or cover letter.",
  profile_document_save_failed: "Your document could not be saved. Try again.",
  application_duplicate: "You've already applied to that job.",
  application_log_duplicate:
    "You've already logged an application to that posting.",
  application_log_post_missing:
    "That posting no longer exists, so the application was not logged. Log it without a posting instead.",
  stage_invalid: "That is not a valid application stage.",
  application_update_failed: "That application could not be updated.",
  application_package_path_invalid:
    "Your saved documents could not be used. Upload them again in your profile, then apply again.",
  application_cover_invalid:
    "That application was not submitted. Keep the cover letter under 4,000 characters, or upload a PDF instead.",
  application_firm_not_accepting:
    "You cannot apply to this listing through Connect.",
  application_not_open:
    "That posting is not taking applications through Connect.",
  application_package_missing:
    "Add a resume to your profile or upload one for this application, then apply again.",
  application_log_invalid:
    "That off-platform application was not logged. Add a company name and try again.",
  application_submit_failed:
    "That application could not be submitted. Try again in a moment.",

  // lib/actions/auth.ts
  login_failed: "Could not log in. Ask for a new code and try again.",
  login_email_required: "Enter your email address to get a sign-in code.",
  login_code_invalid: "That code didn't work. Check it, or ask for a new one.",
  login_code_expired: "That code expired. Enter your email to get a new one.",
  login_code_not_sent: "We couldn't send your sign-in code. Try again in a few minutes.",
  login_account_missing:
    "This email isn't on an invite. Sponsors and alumni: use the address you were invited with. Members: use Sign in with your Queen's email.",

  // lib/actions/alumni.ts
  alumni_account_missing: "This email doesn't have an alumni account. Ask a QUANTT exec for an invite.",
  alumni_profile_invalid: "Check your profile: a name is required, and links must start with https://.",
  alumni_phone_invalid: "Enter a phone number with at least 7 digits.",
  alumni_post_invalid: "Add a title (and a valid https:// link, if you gave one), then post again.",
  alumni_post_failed: "That post could not be changed. It may not be yours, or it's already closed.",
  alumni_message_failed: "That message was not sent. Keep it under 4,000 characters and try again.",
  alumni_conversation_failed: "That conversation could not be opened.",
  alumni_request_invalid: "Write a short intro (under 1,000 characters), then send the request again.",
  alumni_request_failed: "That request could not be changed. It may already be answered.",
  alumni_invite_exists: "That email already has an alumni account.",
  alumni_invite_invalid: "Enter a name and a valid email to invite an alum.",

  // app/auth/quantt/callback/route.ts
  quantt_signin_failed: "QUANTT sign-in didn't go through. Try again, or ask a QUANTT exec.",
  quantt_signin_unconfigured: "QUANTT sign-in only works on connect.quantt.ca.",
  quantt_signin_company: "That email belongs to a sponsor account. Use Sponsor login instead.",

  // lib/actions/admin.ts
  join_request_reject_failed:
    "That request was not rejected. It may have been deleted, or your account may no longer have admin rights.",
  join_request_review_race:
    "Another admin reviewed that request first. The firm and its invite were created anyway — check Companies before approving again.",
  join_request_contact_already_registered:
    "The firm was created and the request approved, but that contact address already has a Connect account, so no invite was sent and their account was not touched. They are not attached to the new firm yet — invite a different contact for the firm, or have them tell an exec which account to link.",
  join_request_review_failed:
    "That request could not be reviewed. Refresh and try again, or contact another exec if it keeps failing.",
  invite_email_already_registered:
    "That address already has a Connect account, so no invite was sent and nothing about the account was changed. Ask them to log in — if they cannot get in, they can use “Forgot your password?” on the login page. Re-inviting never changes an existing account's role.",
  invite_failed:
    "That invite could not be sent. Check the details and try again, or contact another exec if it keeps failing.",
  invite_name_email_required: "Name and email are required.",
  invite_not_pending: "That invite isn't pending any more. They may have just signed in, or it was already cancelled.",
  invite_remind_failed: "The reminder email didn't send. The invite still works; try again in a minute.",
  invite_company_required: "Choose an existing firm or enter a new company name.",
  invite_kind_invalid: "Choose member, admin, or company.",
  invite_tier_required: "Choose a sponsorship tier for this firm.",
  join_request_failed:
    "We could not submit that request right now. Check your details and try again, or email the QUANTT team directly.",
  company_tier_assign_failed:
    "That firm's tier could not be changed. The firm may have been removed, or your account may no longer have admin rights.",
  company_status_invalid: "Choose whether this firm is active or inactive.",
  company_name_required: "Enter the company's name.",
  company_exists: "A company with that name already exists. Find it in the list below.",
  company_amount_invalid: "Enter the sponsorship amount in dollars, like 1000 or 2,500, or leave it blank.",
  company_amount_failed: "The level saved, but the sponsorship amount did not. Try again.",
  company_add_failed: "That company could not be added. Try again, or check that your account still has admin rights.",
  company_access_save_failed:
    "That firm's Connect access could not be saved. The firm may have been removed, or your account may no longer have admin rights.",
  company_capability_value_invalid:
    "That job limit isn't a valid whole number. Leave it blank for unlimited, or enter a whole number of slots.",
  company_capability_mode_invalid:
    "Choose Follow tier, Enable for this company, or Disable for this company for each feature. Refresh the page if the feature list has changed.",
  admins_only: "You need exec access to do that.",

  // lib/actions/tiers.ts
  tier_name_required: "A tier needs a name.",
  tier_rank_invalid:
    "Rank must be a whole number of 1 or more. Rank 0 is reserved for firms with no sponsorship.",
  tier_rank_taken: "Another active tier already uses that rank. Pick a different number.",
  tier_key_duplicate: "A tier with that name already exists. Choose a different name.",
  tier_price_invalid: "Price must be a number, or left blank.",
  tier_save_failed:
    "That tier could not be saved. It may have been removed, or your account may no longer have admin rights.",
  tier_deactivate_system: "That system tier cannot be deactivated.",
  tier_confirm_required:
    "That change removes capability from firms already on this tier. Check the confirmation box and try again.",
  tier_capability_invalid: "That is not a capability this platform enforces.",
  tier_capability_value_invalid:
    "That value isn't a valid whole number. Leave it blank for unlimited, or enter a whole number of slots.",

  // lib/actions/packages.ts
  package_default_missing:
    "That package no longer exists, so it was not made your default.",
  package_missing: "That package no longer exists.",
  package_create_duplicate:
    "That package was not created — you already have a default package. Uncheck \u201cmake this my default\u201d and try again.",
  package_invalid:
    "That package was not saved. Give it a name and a LinkedIn URL, and keep the cover letter under 4,000 characters.",
  package_url_invalid:
    "That LinkedIn URL isn't valid. Use a full http:// or https:// web address.",
  package_file_invalid:
    "That resume or cover letter was not saved. Upload a PDF under 5MB.",

  // lib/actions/messages.ts
  message_invalid:
    "That message was not sent. Write something first, and keep it under 4,000 characters.",
  message_send_failed:
    "That message was not sent. Try again in a moment.",
  conversation_start_forbidden:
    "You do not have permission to start that conversation.",

  // lib/actions/company.ts
  company_url_invalid:
    "That website or logo address isn't valid. Use a full http:// or https:// web address, or leave it blank.",
  company_profile_invalid:
    "That firm profile was not saved. Keep the description short and try again.",

  // lib/actions/profile.ts
  profile_save_failed:
    "Your profile was not saved. Sign out and back in, then try again.",
  profile_section_missing: "That section no longer exists.",
  profile_photo_attach_failed:
    "The photo uploaded but could not be attached to your profile. Sign out and back in, then try again.",
  profile_files_synced:
    "Your photo and resume are kept in sync with auth.quantt.ca. Change them there, or turn off Keep in sync to use different files here.",
  profile_directory_upload_failed:
    "That file was not saved to your QUANTT profile. Try again, or upload it on auth.quantt.ca.",
  profile_sync_failed: "Your sync setting was not saved. Try again.",
  profile_photo_invalid:
    "That photo was not saved. Use a JPEG, PNG, or WebP under 2MB.",
  resume_book_opt_in_failed:
    "Your resume book opt-in was not saved. You are still opted out.",
  personal_email_invalid:
    "Your profile was saved, but not the personal email: use a full address that isn't a Queen's one (it stops working after you graduate).",
  graduation_sync_failed:
    "Your profile was saved, but your grad year and personal email couldn't be sent to auth.quantt.ca. Try saving again.",
  profile_invalid:
    "Your profile was not saved. Check that your name is filled in, that your graduation year is a real year, and that no field is unreasonably long.",
  profile_section_invalid:
    "That section was not added. Give it a short label and a body, keep the body under 4,000 characters, and use a whole number for the order.",
  profile_section_limit:
    "That section was not added — you already have the maximum number of profile sections. Delete one first.",
  resume_book_opt_out_failed:
    "Your resume book consent was NOT withdrawn. Nothing changed — try again, and tell a QUANTT exec if it keeps failing.",

  // lib/actions/company.ts (Team)
  team_invite_domain: "Colleagues must use an email at your firm's domain (the same as yours). Ask a QUANTT exec for anyone else.",
  team_invite_limit: "Your firm has reached its contact limit. Ask a QUANTT exec to add more.",
  team_invite_taken: "That address already has a Connect account or another invite. Ask a QUANTT exec if it needs to change.",
  team_invite_failed: "The invite didn't go through. Nothing was saved; try again.",
  feedback_empty: "Write something before sending.",
  feedback_kind: "Choose what kind of note this is.",
  feedback_limit: "Your firm has sent a lot today. Try again tomorrow, or email a QUANTT exec.",
  feedback_limit_alum: "You've sent a lot today. Try again tomorrow, or email a QUANTT exec.",
} as const;

/** Every code an action may pass to denyRedirect. */
export type DenialCode = keyof typeof MESSAGES;

const DENIAL_MESSAGES_BY_CODE: Record<DenialCode, string> = MESSAGES;

/**
 * The copy for a code, for the handful of screens that render a refusal
 * through their own `?error=` banner instead of Notice's `?denied=` lookup.
 * The argument is a DenialCode, never URL text, so the result is still copy
 * this repo wrote -- the property Notice exists to guarantee.
 */
export function denialMessage(code: DenialCode): string {
  return DENIAL_MESSAGES_BY_CODE[code];
}

/**
 * Looks up a denial code that may not be a real DenialCode at all -- the
 * whole point is that ?denied= comes from the URL, so an unrecognised (or
 * attacker-supplied) key must resolve to undefined rather than `string`.
 */
export const DENIAL_MESSAGES: Record<string, string | undefined> =
  DENIAL_MESSAGES_BY_CODE;
