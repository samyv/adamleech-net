export interface Exhibition {
  year: string;
  title: string;
  venue: string;
  city: string;
  type: "solo" | "group" | "festival" | "fair";
}

export const exhibitions: Exhibition[] = [
  { year: "2021", title: "Residency Exhibition", venue: "S.M.A.K.", city: "Ghent", type: "solo" },
  { year: "2017", title: "Coupure", venue: "S.M.A.K.", city: "Ghent", type: "group" },
  { year: "2014", title: "YouMe #14", venue: "Private residence", city: "Antwerp", type: "solo" },
  { year: "2012", title: "YouMe #1", venue: "Private residence", city: "Ghent", type: "solo" },
  { year: "2009", title: "Do You Love Me?", venue: "Moderna Museet", city: "Malmö", type: "solo" },
  { year: "2009", title: "KunstFilmBiennale", venue: "Museum Ludwig", city: "Cologne", type: "festival" },
  { year: "2008", title: "Manifesta 7", venue: "Manifesta", city: "Trentino–South Tyrol", type: "group" },
  { year: "2008", title: "Speech Bubble", venue: "Swiss Institute", city: "New York", type: "group" },
  { year: "2008", title: "Group exhibition", venue: "Atelier Frankfurt", city: "Frankfurt", type: "group" },
  { year: "2007", title: "Re-Reading the Future", venue: "S.M.A.K.", city: "Ghent", type: "group" },
  { year: "2007", title: "Group exhibition", venue: "Netwerk Centrum voor Hedendaagse Kunst", city: "Aalst", type: "group" },
  { year: "2007", title: "Group exhibition", venue: "Museum Dhondt-Dhaenens", city: "Deurle", type: "group" },
  { year: "2009", title: "Solo presentation", venue: "Art Brussels", city: "Brussels", type: "fair" },
  { year: "2010", title: "Solo presentation", venue: "The Armory Show", city: "New York", type: "fair" },
  { year: "2009", title: "Screening", venue: "International Film Festival Rotterdam", city: "Rotterdam", type: "festival" },
];
