// Fill in the two values from Supabase (see SETUP.md, step 7).
// These two values are safe to publish: the database rules protect the data.
window.PORTAL_CONFIG = {
  url: "https://erfzhqceqlkwlonftfup.supabase.co",
  key: "sb_publishable_JRd8mNQSL4izlnFb-0j3Og_5z57TAoz",
  domain: "portal.msanh.app",   // hidden email ending used for name + PIN login
  // The recordings of Listening tests: a Google key that only works on this website and only for Google Drive.
  // Empty = Google's own player. player: "teacher" = only Ms Anh gets the new player, "all" = students too.
  audioKey: "AIzaSyAIEk0Lab9Xn-EwgMrzatp3dkL7QIeGI3o",
  player: "teacher"
};
