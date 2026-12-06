/* =====================================================================
   BHALA DESIGNS - CAREERS PAGE CONTENT
   Edit this file to change anything on the Careers page.
   (It is separate from content.js, so updating one never overwrites
   the other.)  Every text has two languages: { en: "...", ml: "..." }
   ===================================================================== */

window.CAREERS = {

  /* ----- CV FORM SETUP (one time, about 5 minutes) -----
     1. Make a free account at forminit.com and create ONE form
        (the free plan allows 1 form, 100 applications a month,
        100 MB of stored CVs).
     2. Copy the Form ID shown for that form and paste it between the
        quotes below, e.g.  formId: "a1b2c3d4e5",
     3. In Forminit, turn on email notifications so each application
        reaches your inbox.
     Until a Form ID is added, the page simply asks people to email
     their CV to the address on the About & Contact page. */
  formId: "kjwc3ojlrzf",

  /* Biggest CV file allowed, in megabytes. */
  maxFileMB: 2,

  heading: { en: "Join us", ml: "ഞങ്ങളോടൊപ്പം ചേരൂ" },
  intro: {
    en: "We are open to applications. If you work in civil, electrical or mechanical engineering, send us your CV and tell us what you do.",
    ml: "ഞങ്ങൾ അപേക്ഷകൾ സ്വീകരിക്കുന്നു. സിവിൽ, ഇലക്ട്രിക്കൽ, മെക്കാനിക്കൽ എഞ്ചിനീയറിംഗ് മേഖലയിൽ പ്രവർത്തിക്കുന്നവർക്ക് CV അയച്ച് നിങ്ങൾ ചെയ്യുന്ന ജോലിയെക്കുറിച്ച് പറയാം."
  },

  /* The three areas people can apply for. They also fill the drop-down
     in the form. Add, rename or remove freely. */
  fields: [
    {
      id: "civil",
      name: { en: "Civil", ml: "സിവിൽ" },
      desc: { en: "Draftsman, engineer and other civil roles", ml: "ഡ്രാഫ്റ്റ്സ്മാൻ, എഞ്ചിനീയർ, മറ്റ് സിവിൽ തസ്തികകൾ" }
    },
    {
      id: "electrical",
      name: { en: "Electrical", ml: "ഇലക്ട്രിക്കൽ" },
      desc: { en: "Electrical engineering roles", ml: "ഇലക്ട്രിക്കൽ എഞ്ചിനീയറിംഗ് തസ്തികകൾ" }
    },
    {
      id: "mechanical",
      name: { en: "Mechanical", ml: "മെക്കാനിക്കൽ" },
      desc: { en: "Mechanical engineering roles", ml: "മെക്കാനിക്കൽ എഞ്ചിനീയറിംഗ് തസ്തികകൾ" }
    }
  ],

  /* Labels and messages on this page. {mb} becomes the file size above. */
  ui: {
    formHeading: { en: "Send your application", ml: "അപേക്ഷ അയയ്ക്കൂ" },
    fName:   { en: "Full name", ml: "മുഴുവൻ പേര്" },
    fEmail:  { en: "Email", ml: "ഇമെയിൽ" },
    fPhone:  { en: "Phone number", ml: "ഫോൺ നമ്പർ" },
    fField:  { en: "Field you are applying for", ml: "ഏത് മേഖലയിലേക്കാണ് അപേക്ഷ" },
    choose:  { en: "Choose one", ml: "ഒന്ന് തിരഞ്ഞെടുക്കൂ" },
    fRole:   { en: "Role (optional)", ml: "തസ്തിക (ഓപ്ഷണൽ)" },
    fNote:   { en: "A few words about you (optional)", ml: "നിങ്ങളെക്കുറിച്ച് ചുരുക്കത്തിൽ (ഓപ്ഷണൽ)" },
    fCv:     { en: "Your CV (PDF only, up to {mb} MB)", ml: "നിങ്ങളുടെ CV (PDF മാത്രം, {mb} MB വരെ)" },
    privacy: { en: "Your CV is used only to consider you for work with Bhala Designs.", ml: "നിങ്ങളുടെ CV, Bhala Designs-ൽ ജോലിക്ക് പരിഗണിക്കാൻ മാത്രം ഉപയോഗിക്കും." },
    send:    { en: "Send application", ml: "അപേക്ഷ അയയ്ക്കൂ" },
    sending: { en: "Sending...", ml: "അയയ്ക്കുന്നു..." },
    thanks:  { en: "Thank you! Your application has been received.", ml: "നന്ദി! നിങ്ങളുടെ അപേക്ഷ ലഭിച്ചു." },
    errFields: { en: "Please fill in your name, email, phone number and field.", ml: "പേര്, ഇമെയിൽ, ഫോൺ നമ്പർ, മേഖല എന്നിവ പൂരിപ്പിക്കുക." },
    errNoFile: { en: "Please choose your CV file.", ml: "CV ഫയൽ തിരഞ്ഞെടുക്കുക." },
    errPdf:    { en: "Please upload your CV as a PDF file.", ml: "CV, PDF ഫയലായി അപ്‌ലോഡ് ചെയ്യുക." },
    errSize:   { en: "The file is too large. Please keep it under {mb} MB.", ml: "ഫയൽ വളരെ വലുതാണ്. {mb} MB-ൽ താഴെ ആക്കുക." },
    errSend:   { en: "Something went wrong. Please try again, or email your CV directly.", ml: "എന്തോ പിശക് സംഭവിച്ചു. വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ CV നേരിട്ട് ഇമെയിൽ ചെയ്യുക." },
    fallback:  { en: "Online applications are opening soon. For now, please email your CV to:", ml: "ഓൺലൈൻ അപേക്ഷ ഉടൻ ആരംഭിക്കും. ഇപ്പോൾ നിങ്ങളുടെ CV ഇവിടേക്ക് ഇമെയിൽ ചെയ്യൂ:" }
  }
};
