/* =====================================================================
   RCCG JESUS HOUSE: CHURCH DETAILS
   This is the only file you need to edit to update the website.
   Leave a value as "" if you don't have it yet; the site copes with blanks.
   ===================================================================== */
window.CHURCH = {
  // Notice at the very top, e.g. "No midweek service this Thursday." Blank hides it.
  notice: "",

  address: "",            // "123 Example Street, Atlanta, GA 30303"
  phone: "",
  email: "",              // prayer requests and messages are sent here
  parking: "",            // e.g. "Free parking behind the building."

  youtube: "",            // full link to your channel
  facebook: "",
  instagram: "",
  latestSermon: { title: "", videoId: "" }, // videoId = the part after "watch?v="

  giveLink: "",           // online giving page
  bank: { name: "", account: "", number: "", routing: "" },

  // Optional form service address (e.g. Formspree). Blank = opens the visitor's email app.
  formEndpoint: "",

  // day: 0 = Sunday ... 6 = Saturday. Times are 24-hour. SAMPLE TIMES: please check.
  services: [
    { name: "Sunday school",       day: 0, start: "09:00", end: "10:00", about: "Small-group Bible teaching for every age." },
    { name: "Sunday worship",      day: 0, start: "10:00", end: "12:00", about: "Praise, prayer and the Word, together as one family.", main: true },
    { name: "Digging Deep",        day: 2, start: "19:00", end: "20:30", about: "Midweek Bible study with time for questions." },
    { name: "Faith Clinic",        day: 4, start: "19:00", end: "20:30", about: "Prayer and teaching to build up your faith." }
  ],

  // Either  date: "2027-02-14"  for a one-off (it disappears once it is over),
  // or      monthly: { week: 1, day: 5 }  for "first Friday of every month".
  events: [
    { name: "Thanksgiving Sunday", monthly: { week: 1, day: 0 }, start: "10:00", end: "12:30", about: "We open each month by thanking God for the last one. Bring your testimony." },
    { name: "Night of prayer",     monthly: { week: 1, day: 5 }, start: "21:00", end: "23:59", about: "An evening of worship and intercession for our families, city and nations." },
    { name: "Newcomers' lunch",    monthly: { week: 3, day: 0 }, start: "12:30", end: "14:00", about: "New here? Stay for a meal and meet the pastors and team." },
    { name: "Community outreach",  monthly: { week: 4, day: 6 }, start: "11:00", end: "14:00", about: "Serving our neighbors with food, friendship and good news." }
  ]
};
