/**
 * ADRK (ע.ד.ר.כ בנייה), the sister business that checks and builds mamads.
 *
 * `ADRK_URL` is the plain link, used once in the text of /memad and once in
 * /services/building-mamad. Buttons use `ADRK_BUTTON_URL` with
 * `ADRK_BUTTON_REL`, so repeated buttons do not read as a link scheme.
 */
export const ADRK_URL = "https://adrk.co.il/mamad-takni";
export const ADRK_BUTTON_URL = `${ADRK_URL}?utm_source=hithadshut&utm_medium=referral&utm_campaign=mamad`;
export const ADRK_BUTTON_REL = "nofollow noopener";
export const ADRK_BUTTON_TEXT = "לבדיקת היתכנות באתר ע.ד.ר.כ בנייה";
