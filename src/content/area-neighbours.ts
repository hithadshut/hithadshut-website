/**
 * Four nearby cities that have a page on the site, from the closest ones by
 * distance. In the south and around Jerusalem the distances are larger.
 */
export const AREA_NEIGHBOURS: Record<string, readonly string[]> = {
  "tel-aviv": ["givatayim", "ramat-gan", "or-yehuda", "ganei-tikva"],
  "jerusalem": ["modiin", "shoham", "rehovot", "yehud"],
  "haifa": ["kiryat", "nahariya", "zichron-yaakov", "afula"],
  "rishon-lezion": ["or-yehuda", "rehovot", "givatayim", "ramat-gan"],
  "petah-tikva": ["ganei-tikva", "ramat-gan", "yehud", "rosh-haayin"],
  "netanya": ["hadera", "raanana", "kfar-saba", "herzliya"],
  "beer-sheva": ["ashkelon", "ashdod", "jerusalem", "rehovot"],
  "ashdod": ["ashkelon", "rehovot", "rishon-lezion", "beer-sheva"],
  "ashkelon": ["ashdod", "rehovot", "rishon-lezion", "beer-sheva"],
  "rehovot": ["rishon-lezion", "or-yehuda", "shoham", "yehud"],
  "ramat-gan": ["givatayim", "tel-aviv", "ganei-tikva", "or-yehuda"],
  "givatayim": ["ramat-gan", "tel-aviv", "or-yehuda", "ganei-tikva"],
  "herzliya": ["ramat-hasharon", "raanana", "hod-hasharon", "kfar-saba"],
  "raanana": ["herzliya", "kfar-saba", "hod-hasharon", "ramat-hasharon"],
  "kfar-saba": ["hod-hasharon", "raanana", "herzliya", "ramat-hasharon"],
  "modiin": ["shoham", "yehud", "rehovot", "jerusalem"],
  "hadera": ["netanya", "zichron-yaakov", "raanana", "kfar-saba"],
  "nahariya": ["kiryat", "haifa", "afula", "zichron-yaakov"],
  "kiryat": ["haifa", "nahariya", "zichron-yaakov", "afula"],
  "afula": ["zichron-yaakov", "kiryat", "haifa", "hadera"],
  "ramat-hasharon": ["herzliya", "hod-hasharon", "raanana", "kfar-saba"],
  "hod-hasharon": ["kfar-saba", "raanana", "ramat-hasharon", "herzliya"],
  "yehud": ["or-yehuda", "ganei-tikva", "petah-tikva", "shoham"],
  "ganei-tikva": ["yehud", "petah-tikva", "or-yehuda", "ramat-gan"],
  "or-yehuda": ["yehud", "ganei-tikva", "ramat-gan", "givatayim"],
  "rosh-haayin": ["petah-tikva", "ganei-tikva", "hod-hasharon", "yehud"],
  "shoham": ["yehud", "or-yehuda", "modiin", "rosh-haayin"],
  "zichron-yaakov": ["hadera", "haifa", "netanya", "kiryat"],
};
