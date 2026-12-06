// Official 2008 USCIS Civics Test (100 Questions)
// Hardcoded for New York State (Governor, Senators, Capital)
window.CIVICS_QUESTIONS = [
  // A: Principles of American Democracy
  {
    id: 1,
    category: "Principles of American Democracy",
    q: "What is the supreme law of the land?",
    a: ["the Constitution"],
    short: "The Constitution",
    is6520: false
  },
  {
    id: 2,
    category: "Principles of American Democracy",
    q: "What does the Constitution do?",
    a: [
      "sets up the government",
      "defines the government",
      "protects basic rights of Americans"
    ],
    short: "Sets up and defines the government; protects basic rights",
    is6520: false
  },
  {
    id: 3,
    category: "Principles of American Democracy",
    q: "The idea of self-government is in the first three words of the Constitution. What are these words?",
    a: ["We the People"],
    short: "We the People",
    is6520: false
  },
  {
    id: 4,
    category: "Principles of American Democracy",
    q: "What is an amendment?",
    a: [
      "a change (to the Constitution)",
      "an addition (to the Constitution)"
    ],
    short: "A change or addition to the Constitution",
    is6520: false
  },
  {
    id: 5,
    category: "Principles of American Democracy",
    q: "What do we call the first ten amendments to the Constitution?",
    a: ["the Bill of Rights"],
    short: "The Bill of Rights",
    is6520: false
  },
  {
    id: 6,
    category: "Principles of American Democracy",
    q: "What is one right or freedom from the First Amendment?*",
    a: ["speech", "religion", "assembly", "press", "petition the government"],
    short: "Speech, religion, assembly, press, or petition",
    is6520: true
  },
  {
    id: 7,
    category: "Principles of American Democracy",
    q: "How many amendments does the Constitution have?",
    a: ["twenty-seven (27)"],
    short: "Twenty-seven (27)",
    is6520: false
  },
  {
    id: 8,
    category: "Principles of American Democracy",
    q: "What did the Declaration of Independence do?",
    a: [
      "announced our independence (from Great Britain)",
      "declared our independence (from Great Britain)",
      "said that the United States is free (from Great Britain)"
    ],
    short: "Declared our independence from Great Britain",
    is6520: false
  },
  {
    id: 9,
    category: "Principles of American Democracy",
    q: "What are two rights in the Declaration of Independence?",
    a: ["life", "liberty", "pursuit of happiness"],
    short: "Life, liberty, and pursuit of happiness",
    is6520: false
  },
  {
    id: 10,
    category: "Principles of American Democracy",
    q: "What is freedom of religion?",
    a: ["You can practice any religion, or not practice a religion."],
    short: "You can practice any religion, or not practice a religion",
    is6520: false
  },
  {
    id: 11,
    category: "Principles of American Democracy",
    q: "What is the economic system in the United States?*",
    a: ["capitalist economy", "market economy"],
    short: "Capitalist / market economy",
    is6520: true
  },
  {
    id: 12,
    category: "Principles of American Democracy",
    q: "What is the “rule of law”?",
    a: [
      "Everyone must follow the law.",
      "Leaders must obey the law.",
      "Government must obey the law.",
      "No one is above the law."
    ],
    short: "Everyone must follow the law; no one is above the law",
    is6520: false
  },

  // B: System of Government
  {
    id: 13,
    category: "System of Government",
    q: "Name one branch or part of the government.*",
    a: ["Congress", "legislative", "President", "executive", "the courts", "judicial"],
    short: "Legislative (Congress), Executive (President), or Judicial (Courts)",
    is6520: true
  },
  {
    id: 14,
    category: "System of Government",
    q: "What stops one branch of government from becoming too powerful?",
    a: ["checks and balances", "separation of powers"],
    short: "Checks and balances / separation of powers",
    is6520: false
  },
  {
    id: 15,
    category: "System of Government",
    q: "Who is in charge of the executive branch?",
    a: ["the President"],
    short: "The President",
    is6520: false
  },
  {
    id: 16,
    category: "System of Government",
    q: "Who makes federal laws?",
    a: [
      "Congress",
      "Senate and House (of Representatives)",
      "(U.S. or national) legislature"
    ],
    short: "Congress (Senate and House of Representatives)",
    is6520: false
  },
  {
    id: 17,
    category: "System of Government",
    q: "What are the two parts of the U.S. Congress?*",
    a: ["the Senate and House (of Representatives)"],
    short: "The Senate and House of Representatives",
    is6520: true
  },
  {
    id: 18,
    category: "System of Government",
    q: "How many U.S. Senators are there?",
    a: ["one hundred (100)"],
    short: "One hundred (100)",
    is6520: false
  },
  {
    id: 19,
    category: "System of Government",
    q: "We elect a U.S. Senator for how many years?",
    a: ["six (6)"],
    short: "Six (6) years",
    is6520: false
  },
  {
    id: 20,
    category: "System of Government",
    q: "Who is one of your state’s U.S. Senators now?* (NY)",
    a: ["Chuck Schumer", "Kirsten Gillibrand"],
    short: "Chuck Schumer or Kirsten Gillibrand",
    is6520: true
  },
  {
    id: 21,
    category: "System of Government",
    q: "The House of Representatives has how many voting members?",
    a: ["four hundred thirty-five (435)"],
    short: "Four hundred thirty-five (435)",
    is6520: false
  },
  {
    id: 22,
    category: "System of Government",
    q: "We elect a U.S. Representative for how many years?",
    a: ["two (2)"],
    short: "Two (2) years",
    is6520: false
  },
  {
    id: 23,
    category: "System of Government",
    q: "Name your U.S. Representative.",
    a: ["Answers vary by NY congressional district (check house.gov)"],
    short: "Varies by NY congressional district (house.gov)",
    is6520: false
  },
  {
    id: 24,
    category: "System of Government",
    q: "Who does a U.S. Senator represent?",
    a: ["all people of the state"],
    short: "All people of the state",
    is6520: false
  },
  {
    id: 25,
    category: "System of Government",
    q: "Why do some states have more Representatives than other states?",
    a: [
      "(because of) the state’s population",
      "(because) they have more people",
      "(because) some states have more people"
    ],
    short: "Because of the state’s population",
    is6520: false
  },
  {
    id: 26,
    category: "System of Government",
    q: "We elect a President for how many years?",
    a: ["four (4)"],
    short: "Four (4) years",
    is6520: false
  },
  {
    id: 27,
    category: "System of Government",
    q: "In what month do we vote for President?*",
    a: ["November"],
    short: "November",
    is6520: true
  },
  {
    id: 28,
    category: "System of Government",
    q: "What is the name of the President of the United States now?*",
    a: ["Donald Trump (Donald J. Trump)"],
    short: "Donald Trump",
    is6520: true
  },
  {
    id: 29,
    category: "System of Government",
    q: "What is the name of the Vice President of the United States now?",
    a: ["JD Vance (James David Vance)"],
    short: "JD Vance",
    is6520: false
  },
  {
    id: 30,
    category: "System of Government",
    q: "If the President can no longer serve, who becomes President?",
    a: ["the Vice President"],
    short: "The Vice President",
    is6520: false
  },
  {
    id: 31,
    category: "System of Government",
    q: "If both the President and the Vice President can no longer serve, who becomes President?",
    a: ["the Speaker of the House"],
    short: "The Speaker of the House",
    is6520: false
  },
  {
    id: 32,
    category: "System of Government",
    q: "Who is the Commander in Chief of the military?",
    a: ["the President"],
    short: "The President",
    is6520: false
  },
  {
    id: 33,
    category: "System of Government",
    q: "Who signs bills to become laws?",
    a: ["the President"],
    short: "The President",
    is6520: false
  },
  {
    id: 34,
    category: "System of Government",
    q: "Who vetoes bills?",
    a: ["the President"],
    short: "The President",
    is6520: false
  },
  {
    id: 35,
    category: "System of Government",
    q: "What does the President’s Cabinet do?",
    a: ["advises the President"],
    short: "Advises the President",
    is6520: false
  },
  {
    id: 36,
    category: "System of Government",
    q: "What are two Cabinet-level positions?",
    a: [
      "Secretary of Agriculture",
      "Secretary of Commerce",
      "Secretary of Defense",
      "Secretary of Education",
      "Secretary of Energy",
      "Secretary of Health and Human Services",
      "Secretary of Homeland Security",
      "Secretary of Housing and Urban Development",
      "Secretary of the Interior",
      "Secretary of Labor",
      "Secretary of State",
      "Secretary of Transportation",
      "Secretary of the Treasury",
      "Secretary of Veterans Affairs",
      "Attorney General",
      "Vice President"
    ],
    short: "Secretary of State, Secretary of Defense, Attorney General, etc.",
    is6520: false
  },
  {
    id: 37,
    category: "System of Government",
    q: "What does the judicial branch do?",
    a: [
      "reviews laws",
      "explains laws",
      "resolves disputes (disagreements)",
      "decides if a law goes against the Constitution"
    ],
    short: "Reviews/explains laws and resolves disputes",
    is6520: false
  },
  {
    id: 38,
    category: "System of Government",
    q: "What is the highest court in the United States?",
    a: ["the Supreme Court"],
    short: "The Supreme Court",
    is6520: false
  },
  {
    id: 39,
    category: "System of Government",
    q: "How many justices are on the Supreme Court?",
    a: ["nine (9)"],
    short: "Nine (9)",
    is6520: false
  },
  {
    id: 40,
    category: "System of Government",
    q: "Who is the Chief Justice of the United States now?",
    a: ["John Roberts (John G. Roberts, Jr.)"],
    short: "John Roberts",
    is6520: false
  },
  {
    id: 41,
    category: "System of Government",
    q: "Under our Constitution, some powers belong to the federal government. What is one power of the federal government?",
    a: [
      "to print money",
      "to declare war",
      "to create an army",
      "to make treaties"
    ],
    short: "Print money, declare war, create an army, or make treaties",
    is6520: false
  },
  {
    id: 42,
    category: "System of Government",
    q: "Under our Constitution, some powers belong to the states. What is one power of the states?",
    a: [
      "provide schooling and education",
      "provide protection (police)",
      "provide safety (fire departments)",
      "give a driver’s license",
      "approve zoning and land use"
    ],
    short: "Schooling, police, fire departments, driver’s licenses, or zoning",
    is6520: false
  },
  {
    id: 43,
    category: "System of Government",
    q: "Who is the Governor of your state now? (NY)",
    a: ["Kathy Hochul"],
    short: "Kathy Hochul",
    is6520: false
  },
  {
    id: 44,
    category: "System of Government",
    q: "What is the capital of your state?* (NY)",
    a: ["Albany"],
    short: "Albany",
    is6520: true
  },
  {
    id: 45,
    category: "System of Government",
    q: "What are the two major political parties in the United States?*",
    a: ["Democratic and Republican"],
    short: "Democratic and Republican",
    is6520: true
  },
  {
    id: 46,
    category: "System of Government",
    q: "What is the political party of the President now?",
    a: ["Republican (Party)"],
    short: "Republican Party",
    is6520: false
  },
  {
    id: 47,
    category: "System of Government",
    q: "What is the name of the Speaker of the House of Representatives now?",
    a: ["Mike Johnson"],
    short: "Mike Johnson",
    is6520: false
  },

  // C: Rights and Responsibilities
  {
    id: 48,
    category: "Rights and Responsibilities",
    q: "There are four amendments to the Constitution about who can vote. Describe one of them.",
    a: [
      "Citizens eighteen (18) and older (can vote).",
      "You don’t have to pay (a poll tax) to vote.",
      "Any citizen can vote. (Women and men can vote.)",
      "A male citizen of any race (can vote)."
    ],
    short: "Citizens 18+ can vote / no poll tax / any citizen can vote",
    is6520: false
  },
  {
    id: 49,
    category: "Rights and Responsibilities",
    q: "What is one responsibility that is only for United States citizens?*",
    a: ["serve on a jury", "vote in a federal election"],
    short: "Serve on a jury or vote in a federal election",
    is6520: true
  },
  {
    id: 50,
    category: "Rights and Responsibilities",
    q: "Name one right only for United States citizens.",
    a: ["vote in a federal election", "run for federal office"],
    short: "Vote in a federal election or run for federal office",
    is6520: false
  },
  {
    id: 51,
    category: "Rights and Responsibilities",
    q: "What are two rights of everyone living in the United States?",
    a: [
      "freedom of expression",
      "freedom of speech",
      "freedom of assembly",
      "freedom to petition the government",
      "freedom of religion",
      "the right to bear arms"
    ],
    short: "Freedom of speech, religion, assembly, expression, or right to bear arms",
    is6520: false
  },
  {
    id: 52,
    category: "Rights and Responsibilities",
    q: "What do we show loyalty to when we say the Pledge of Allegiance?",
    a: ["the United States", "the flag"],
    short: "The United States and the flag",
    is6520: false
  },
  {
    id: 53,
    category: "Rights and Responsibilities",
    q: "What is one promise you make when you become a United States citizen?",
    a: [
      "give up loyalty to other countries",
      "defend the Constitution and laws of the United States",
      "obey the laws of the United States",
      "serve in the U.S. military (if needed)",
      "serve (do important work for) the nation (if needed)",
      "be loyal to the United States"
    ],
    short: "Defend the Constitution, obey U.S. laws, and be loyal to the U.S.",
    is6520: false
  },
  {
    id: 54,
    category: "Rights and Responsibilities",
    q: "How old do citizens have to be to vote for President?*",
    a: ["eighteen (18) and older"],
    short: "Eighteen (18) and older",
    is6520: true
  },
  {
    id: 55,
    category: "Rights and Responsibilities",
    q: "What are two ways that Americans can participate in their democracy?",
    a: [
      "vote",
      "join a political party",
      "help with a campaign",
      "join a civic group",
      "join a community group",
      "give an elected official your opinion on an issue",
      "call Senators and Representatives",
      "publicly support or oppose an issue or policy",
      "run for office",
      "write to a newspaper"
    ],
    short: "Vote, join a political party, help with a campaign, or run for office",
    is6520: false
  },
  {
    id: 56,
    category: "Rights and Responsibilities",
    q: "When is the last day you can send in federal income tax forms?*",
    a: ["April 15"],
    short: "April 15",
    is6520: true
  },
  {
    id: 57,
    category: "Rights and Responsibilities",
    q: "When must all men register for the Selective Service?",
    a: [
      "at age eighteen (18)",
      "between eighteen (18) and twenty-six (26)"
    ],
    short: "At age 18 (between 18 and 26)",
    is6520: false
  },

  // AMERICAN HISTORY — A: Colonial Period and Independence
  {
    id: 58,
    category: "Colonial Period & Independence",
    q: "What is one reason colonists came to America?",
    a: [
      "freedom",
      "political liberty",
      "religious freedom",
      "economic opportunity",
      "practice their religion",
      "escape persecution"
    ],
    short: "Freedom, religious freedom, economic opportunity, or escape persecution",
    is6520: false
  },
  {
    id: 59,
    category: "Colonial Period & Independence",
    q: "Who lived in America before the Europeans arrived?",
    a: ["American Indians", "Native Americans"],
    short: "American Indians / Native Americans",
    is6520: false
  },
  {
    id: 60,
    category: "Colonial Period & Independence",
    q: "What group of people was taken to America and sold as slaves?",
    a: ["Africans", "people from Africa"],
    short: "Africans (people from Africa)",
    is6520: false
  },
  {
    id: 61,
    category: "Colonial Period & Independence",
    q: "Why did the colonists fight the British?",
    a: [
      "because of high taxes (taxation without representation)",
      "because the British army stayed in their houses (boarding, quartering)",
      "because they didn’t have self-government"
    ],
    short: "High taxes, quartering of troops, and lack of self-government",
    is6520: false
  },
  {
    id: 62,
    category: "Colonial Period & Independence",
    q: "Who wrote the Declaration of Independence?",
    a: ["(Thomas) Jefferson"],
    short: "Thomas Jefferson",
    is6520: false
  },
  {
    id: 63,
    category: "Colonial Period & Independence",
    q: "When was the Declaration of Independence adopted?",
    a: ["July 4, 1776"],
    short: "July 4, 1776",
    is6520: false
  },
  {
    id: 64,
    category: "Colonial Period & Independence",
    q: "There were 13 original states. Name three.",
    a: [
      "New Hampshire", "Massachusetts", "Rhode Island", "Connecticut",
      "New York", "New Jersey", "Pennsylvania", "Delaware",
      "Maryland", "Virginia", "North Carolina", "South Carolina", "Georgia"
    ],
    short: "New York, New Jersey, Pennsylvania (among the 13 colonies)",
    is6520: false
  },
  {
    id: 65,
    category: "Colonial Period & Independence",
    q: "What happened at the Constitutional Convention?",
    a: [
      "The Constitution was written.",
      "The Founding Fathers wrote the Constitution."
    ],
    short: "The Constitution was written",
    is6520: false
  },
  {
    id: 66,
    category: "Colonial Period & Independence",
    q: "When was the Constitution written?",
    a: ["1787"],
    short: "1787",
    is6520: false
  },
  {
    id: 67,
    category: "Colonial Period & Independence",
    q: "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
    a: ["(James) Madison", "(Alexander) Hamilton", "(John) Jay", "Publius"],
    short: "James Madison, Alexander Hamilton, John Jay, or Publius",
    is6520: false
  },
  {
    id: 68,
    category: "Colonial Period & Independence",
    q: "What is one thing Benjamin Franklin is famous for?",
    a: [
      "U.S. diplomat",
      "oldest member of the Constitutional Convention",
      "first Postmaster General of the United States",
      "writer of “Poor Richard’s Almanac”",
      "started the first free libraries"
    ],
    short: "U.S. diplomat, first Postmaster General, or started free libraries",
    is6520: false
  },
  {
    id: 69,
    category: "Colonial Period & Independence",
    q: "Who is the “Father of Our Country”?",
    a: ["(George) Washington"],
    short: "George Washington",
    is6520: false
  },
  {
    id: 70,
    category: "Colonial Period & Independence",
    q: "Who was the first President?*",
    a: ["(George) Washington"],
    short: "George Washington",
    is6520: true
  },

  // B: 1800s
  {
    id: 71,
    category: "1800s History",
    q: "What territory did the United States buy from France in 1803?",
    a: ["the Louisiana Territory", "Louisiana"],
    short: "The Louisiana Territory (Louisiana)",
    is6520: false
  },
  {
    id: 72,
    category: "1800s History",
    q: "Name one war fought by the United States in the 1800s.",
    a: ["War of 1812", "Mexican-American War", "Civil War", "Spanish-American War"],
    short: "War of 1812, Mexican-American War, Civil War, or Spanish-American War",
    is6520: false
  },
  {
    id: 73,
    category: "1800s History",
    q: "Name the U.S. war between the North and the South.",
    a: ["the Civil War", "the War between the States"],
    short: "The Civil War",
    is6520: false
  },
  {
    id: 74,
    category: "1800s History",
    q: "Name one problem that led to the Civil War.",
    a: ["slavery", "economic reasons", "states’ rights"],
    short: "Slavery, economic reasons, or states’ rights",
    is6520: false
  },
  {
    id: 75,
    category: "1800s History",
    q: "What was one important thing that Abraham Lincoln did?*",
    a: [
      "freed the slaves (Emancipation Proclamation)",
      "saved (or preserved) the Union",
      "led the United States during the Civil War"
    ],
    short: "Freed the slaves and saved the Union during the Civil War",
    is6520: true
  },
  {
    id: 76,
    category: "1800s History",
    q: "What did the Emancipation Proclamation do?",
    a: [
      "freed the slaves",
      "freed slaves in the Confederacy",
      "freed slaves in the Confederate states",
      "freed slaves in most Southern states"
    ],
    short: "Freed slaves in the Confederacy",
    is6520: false
  },
  {
    id: 77,
    category: "1800s History",
    q: "What did Susan B. Anthony do?",
    a: ["fought for women’s rights", "fought for civil rights"],
    short: "Fought for women’s rights and civil rights",
    is6520: false
  },

  // C: Recent American History
  {
    id: 78,
    category: "Recent American History",
    q: "Name one war fought by the United States in the 1900s.*",
    a: ["World War I", "World War II", "Korean War", "Vietnam War", "(Persian) Gulf War"],
    short: "WWI, WWII, Korean War, Vietnam War, or Gulf War",
    is6520: true
  },
  {
    id: 79,
    category: "Recent American History",
    q: "Who was President during World War I?",
    a: ["(Woodrow) Wilson"],
    short: "Woodrow Wilson",
    is6520: false
  },
  {
    id: 80,
    category: "Recent American History",
    q: "Who was President during the Great Depression and World War II?",
    a: ["(Franklin) Roosevelt"],
    short: "Franklin Roosevelt",
    is6520: false
  },
  {
    id: 81,
    category: "Recent American History",
    q: "Who did the United States fight in World War II?",
    a: ["Japan, Germany, and Italy"],
    short: "Japan, Germany, and Italy",
    is6520: false
  },
  {
    id: 82,
    category: "Recent American History",
    q: "Before he was President, Eisenhower was a general. What war was he in?",
    a: ["World War II"],
    short: "World War II",
    is6520: false
  },
  {
    id: 83,
    category: "Recent American History",
    q: "During the Cold War, what was the main concern of the United States?",
    a: ["Communism"],
    short: "Communism",
    is6520: false
  },
  {
    id: 84,
    category: "Recent American History",
    q: "What movement tried to end racial discrimination?",
    a: ["civil rights (movement)"],
    short: "Civil rights movement",
    is6520: false
  },
  {
    id: 85,
    category: "Recent American History",
    q: "What did Martin Luther King, Jr. do?*",
    a: ["fought for civil rights", "worked for equality for all Americans"],
    short: "Fought for civil rights and equality for all Americans",
    is6520: true
  },
  {
    id: 86,
    category: "Recent American History",
    q: "What major event happened on September 11, 2001, in the United States?",
    a: ["Terrorists attacked the United States."],
    short: "Terrorists attacked the United States",
    is6520: false
  },
  {
    id: 87,
    category: "Recent American History",
    q: "Name one American Indian tribe in the United States.",
    a: [
      "Cherokee", "Navajo", "Sioux", "Chippewa", "Choctaw", "Pueblo",
      "Apache", "Iroquois", "Creek", "Blackfeet", "Seminole", "Cheyenne",
      "Arawak", "Shawnee", "Mohegan", "Huron", "Oneida", "Lakota",
      "Crow", "Teton", "Hopi", "Inuit"
    ],
    short: "Cherokee, Navajo, Sioux, Iroquois, Apache, etc.",
    is6520: false
  },

  // INTEGRATED CIVICS — A: Geography
  {
    id: 88,
    category: "Geography",
    q: "Name one of the two longest rivers in the United States.",
    a: ["Missouri (River)", "Mississippi (River)"],
    short: "Missouri River or Mississippi River",
    is6520: false
  },
  {
    id: 89,
    category: "Geography",
    q: "What ocean is on the West Coast of the United States?",
    a: ["Pacific (Ocean)"],
    short: "Pacific Ocean",
    is6520: false
  },
  {
    id: 90,
    category: "Geography",
    q: "What ocean is on the East Coast of the United States?",
    a: ["Atlantic (Ocean)"],
    short: "Atlantic Ocean",
    is6520: false
  },
  {
    id: 91,
    category: "Geography",
    q: "Name one U.S. territory.",
    a: [
      "Puerto Rico",
      "U.S. Virgin Islands",
      "American Samoa",
      "Northern Mariana Islands",
      "Guam"
    ],
    short: "Puerto Rico, U.S. Virgin Islands, Guam, American Samoa, or Northern Mariana Islands",
    is6520: false
  },
  {
    id: 92,
    category: "Geography",
    q: "Name one state that borders Canada.",
    a: [
      "Maine", "New Hampshire", "Vermont", "New York", "Pennsylvania",
      "Ohio", "Michigan", "Minnesota", "North Dakota", "Montana",
      "Idaho", "Washington", "Alaska"
    ],
    short: "New York, Maine, Michigan, Washington, Alaska, etc.",
    is6520: false
  },
  {
    id: 93,
    category: "Geography",
    q: "Name one state that borders Mexico.",
    a: ["California", "Arizona", "New Mexico", "Texas"],
    short: "California, Arizona, New Mexico, or Texas",
    is6520: false
  },
  {
    id: 94,
    category: "Geography",
    q: "What is the capital of the United States?*",
    a: ["Washington, D.C."],
    short: "Washington, D.C.",
    is6520: true
  },
  {
    id: 95,
    category: "Geography",
    q: "Where is the Statue of Liberty?*",
    a: [
      "New York (Harbor)",
      "Liberty Island",
      "Also acceptable: New Jersey, near New York City, on the Hudson (River)"
    ],
    short: "New York Harbor / Liberty Island",
    is6520: true
  },

  // B: Symbols
  {
    id: 96,
    category: "Symbols",
    q: "Why does the flag have 13 stripes?",
    a: [
      "because there were 13 original colonies",
      "because the stripes represent the original colonies"
    ],
    short: "Because there were 13 original colonies",
    is6520: false
  },
  {
    id: 97,
    category: "Symbols",
    q: "Why does the flag have 50 stars?*",
    a: [
      "because there is one star for each state",
      "because each star represents a state",
      "because there are 50 states"
    ],
    short: "Because there are 50 states (one star for each state)",
    is6520: true
  },
  {
    id: 98,
    category: "Symbols",
    q: "What is the name of the national anthem?",
    a: ["The Star-Spangled Banner"],
    short: "The Star-Spangled Banner",
    is6520: false
  },

  // C: Holidays
  {
    id: 99,
    category: "Holidays",
    q: "When do we celebrate Independence Day?*",
    a: ["July 4"],
    short: "July 4",
    is6520: true
  },
  {
    id: 100,
    category: "Holidays",
    q: "Name two national U.S. holidays.",
    a: [
      "New Year’s Day",
      "Martin Luther King, Jr. Day",
      "Presidents’ Day",
      "Memorial Day",
      "Juneteenth",
      "Independence Day",
      "Labor Day",
      "Columbus Day",
      "Veterans Day",
      "Thanksgiving",
      "Christmas"
    ],
    short: "Independence Day, Thanksgiving, Memorial Day, Labor Day, etc.",
    is6520: false
  }
];
