/* ------------------------------------------------------------------
   SITE CONFIG – edit this file to update company details.
   Details come from the reference site (aksuninternational.netlify.app)
   and the address / map link supplied by the company.
------------------------------------------------------------------- */
window.SITE = {
  name: "Aksun International Pvt Ltd",
  shortName: "AKSUN",
  tagline: "Connecting India to the World.",

  address: [
    "Second Floor, Door No. 66, 1150, Kalabhavan Rd.",
    "Near Town Hall, West Side of North Town Hall",
    "North Kaloor, Kaloor, Kochi",
    "Ernakulam, Kerala 682018"
  ],
  mapQuery: "Second Floor, Door No.66, 1150, Kalabhavan Rd., Near Town Hall, North Kaloor, Kaloor, Kochi, Ernakulam, Kerala 682018",
  mapsUrl: "https://maps.app.goo.gl/h4JDYa2Gmsfan58D8?g_st=ac",

  // The reference site lists WhatsApp as its contact method (wa.me/919544972247).
  phones: ["+91 95449 72247"],
  whatsapp: "919544972247",
  // No official email appears on the reference site. Add one here (e.g. "sales@yourdomain.com").
  email: "",

  // ENQUIRY FORM DELIVERY
  // Paste a form endpoint here (Formspree, Web3Forms, Getform, or your own CRM webhook).
  // Example: "https://formspree.io/f/xxxxxxx"   The form POSTs JSON; a 2xx response is shown as "sent".
  // If no endpoint is set but an email is, the form opens the visitor's mail app with the enquiry
  // pre-filled (labelled honestly). If neither is set, the form offers WhatsApp instead and never
  // pretends to send.
  formEndpoint: "",

  referenceUrl: "https://aksuninternational.netlify.app"
};
