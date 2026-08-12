// ---------- Types ----------
export interface Social {
  platform: string;
  url: string;
}

export interface Contact {
  email: string;
  socials: Social[];
}

// ---------- Data ----------
export const contact: Contact = {
  email: "yuvrajaingh1508@gmail.com",
  socials: [
    { platform: "GitHub", url: "https://github.com/youwe0" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/yuvraj-singh-ab72181b1/" },
  ],
};
