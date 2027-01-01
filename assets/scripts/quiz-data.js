// Boards for Quiz Board: five topics each, with five questions from easy (100) to hard (500).
// Each question is [question, answer].
const quizBoards = [
  {name: "Grammar Challenge", topics: [
    ["Passive voice", [
      ["Make it passive: “They clean the room every day.”", "The room is cleaned every day."],
      ["Make it passive: “Shakespeare wrote Hamlet.”", "Hamlet was written by Shakespeare."],
      ["Make it passive: “They are building a new school.”", "A new school is being built."],
      ["Make it passive: “Someone has stolen my bike.”", "My bike has been stolen."],
      ["Make it passive: “They should have told us.”", "We should have been told."]
    ]],
    ["Conditionals", [
      ["Complete: “If you heat ice, it ___.” (melt)", "melts"],
      ["Complete: “If it rains tomorrow, we ___ at home.” (stay)", "will stay"],
      ["Complete: “If I ___ rich, I would travel the world.” (be)", "were (“was” is also used in informal English)"],
      ["Complete: “If she had studied, she ___ the exam.” (pass)", "would have passed"],
      ["Say it without “if”: “If you don’t hurry, you’ll miss the bus.”", "Unless you hurry, you’ll miss the bus."]
    ]],
    ["Wish sentences", [
      ["Complete: “I wish I ___ a car.” (have) You don’t have one now.", "had"],
      ["Complete: “I wish I ___ speak French.” You can’t speak it now.", "could"],
      ["Complete: “I wish I ___ harder last year.” (study)", "had studied"],
      ["Complete: “I wish you ___ making that noise!” (stop)", "would stop"],
      ["Use “wish”: “I’m sorry I told him the secret.”", "I wish I hadn’t told him the secret."]
    ]],
    ["Neither, either, both, so, nor", [
      ["Agree: “I like pizza.” – “___ do I.”", "So"],
      ["Agree: “I don’t like snakes.” – “___ do I.”", "Neither (or Nor)"],
      ["Complete: “Ali is tall. Aziz is tall too. ___ Ali and Aziz are tall.”", "Both"],
      ["Complete: “You can have ___ tea or coffee.”", "either"],
      ["Correct the mistake: “Neither of them don’t know the answer.”", "Neither of them knows the answer. (“know” is also used in informal English)"]
    ]],
    ["Perfect tenses", [
      ["Complete: “I have ___ to London twice.” (be)", "been"],
      ["“For” or “since”? “She has lived here ___ 2015.”", "since"],
      ["Complete: “When we arrived, the film ___ already ___.” (start)", "had … started"],
      ["Complete: “I ___ for two hours, and I’m still waiting.” (wait)", "have been waiting"],
      ["Complete: “By next June, I ___ here for ten years.” (work)", "will have worked (or will have been working)"]
    ]]
  ]},
  {name: "Grammar Basics", topics: [
    ["Articles", [
      ["“A” or “an”? “She is ___ honest person.”", "an (the h is silent)"],
      ["“A” or “an”? “He goes to ___ university in Tashkent.”", "a (“university” starts with a “y” sound)"],
      ["“A”, “the” or nothing? “___ Sun rises in the east.”", "The"],
      ["“The” or nothing? “We had ___ lunch at one o’clock.”", "nothing: We had lunch at one o’clock."],
      ["Correct the mistake: “He plays a football every the Sunday.”", "He plays football every Sunday."]
    ]],
    ["Prepositions", [
      ["“In”, “on” or “at”? “The lesson starts ___ nine o’clock.”", "at"],
      ["“In”, “on” or “at”? “My birthday is ___ 5 May.”", "on"],
      ["Complete: “She is good ___ maths.”", "at"],
      ["Complete: “We are looking forward ___ the holidays.”", "to"],
      ["Complete: “He apologised ___ being late.”", "for"]
    ]],
    ["Comparing things", [
      ["What is the comparative of “big”?", "bigger"],
      ["What is the superlative of “good”?", "(the) best"],
      ["Correct the mistake: “This book is more easy than that one.”", "This book is easier than that one."],
      ["Complete: “He is ___ tall ___ his father.” They are the same height.", "as … as"],
      ["Complete: “The more you practise, ___ you become.” (good)", "the better"]
    ]],
    ["Past tenses", [
      ["What is the past simple of “teach”?", "taught"],
      ["Make it negative: “She went home.”", "She didn’t go home."],
      ["Complete: “I ___ TV when you called.” (watch)", "was watching"],
      ["Make a question: “They saw the film.”", "Did they see the film?"],
      ["Use “used to”: “I played chess as a child, but I don’t now.”", "I used to play chess as a child."]
    ]],
    ["Modal verbs", [
      ["Complete: “You ___ smoke in a hospital.” It is not allowed.", "mustn’t (or can’t)"],
      ["Give advice: “You look tired. You ___ go to bed.”", "should (or ought to)"],
      ["Correct the mistake: “She can to swim very well.”", "She can swim very well."],
      ["“Mustn’t” or “don’t have to”? “It’s Sunday. You ___ get up early.”", "don’t have to"],
      ["Complete: “The lights are off. They ___ be at home.” You are almost sure.", "can’t"]
    ]]
  ]},
  {name: "Vocabulary", topics: [
    ["Opposites", [
      ["What is the opposite of “cheap”?", "expensive"],
      ["What is the opposite of “arrive”?", "leave (or depart)"],
      ["What is the opposite of “ancient”?", "modern"],
      ["Add a prefix to make the opposite: “patient”", "impatient"],
      ["What is the opposite of “generous”?", "mean, selfish or stingy"]
    ]],
    ["Similar meanings", [
      ["Give another word for “happy”.", "glad, pleased, cheerful or delighted"],
      ["Give another word for “start”.", "begin (or commence)"],
      ["Give another word for “important” that begins with E.", "essential"],
      ["Give another word for “very tired”.", "exhausted"],
      ["Give a more formal word for “get”.", "obtain, receive or acquire"]
    ]],
    ["Phrasal verbs", [
      ["Complete: “Please turn ___ the light. It’s dark in here.”", "on"],
      ["What does “give up” mean?", "stop trying, or stop doing something"],
      ["What does “look after” mean?", "take care of"],
      ["Which phrasal verb with “put” means “delay until later”?", "put off"],
      ["What does “run out of” mean?", "use all of something, so that none is left"]
    ]],
    ["Idioms", [
      ["If a test is “a piece of cake”, is it easy or difficult?", "very easy"],
      ["What does “It’s raining cats and dogs” mean?", "It’s raining very heavily."],
      ["What does “once in a blue moon” mean?", "very rarely"],
      ["What does “break the ice” mean?", "make people feel relaxed when they first meet"],
      ["What does “under the weather” mean?", "slightly ill"]
    ]],
    ["Word partners", [
      ["“Make” or “do”? “___ your homework”", "do"],
      ["“Make” or “do”? “___ a mistake”", "make"],
      ["“Say” or “tell”? “___ the truth”", "tell"],
      ["Complete: “pay ___ to the teacher”", "attention"],
      ["Which word goes with both “rain” and “traffic”: strong, heavy or big?", "heavy"]
    ]]
  ]},
  {name: "World Knowledge", topics: [
    ["Countries", [
      ["What is the capital of France?", "Paris"],
      ["What is the capital of Japan?", "Tokyo"],
      ["Which country gave the Statue of Liberty to the USA?", "France"],
      ["What is the capital of Australia?", "Canberra"],
      ["Which country has the most islands in the world?", "Sweden"]
    ]],
    ["Animals", [
      ["What is the largest animal in the world?", "the blue whale"],
      ["What is the fastest land animal?", "the cheetah"],
      ["How many legs does a spider have?", "eight"],
      ["What do we call a baby kangaroo?", "a joey"],
      ["Which is the only mammal that can truly fly?", "the bat"]
    ]],
    ["Science", [
      ["What is H₂O?", "water"],
      ["Which planet is known as the Red Planet?", "Mars"],
      ["At sea level, at what temperature does water boil in degrees Celsius?", "100"],
      ["Which gas do plants take in from the air to make food?", "carbon dioxide"],
      ["What is the hardest natural material?", "diamond"]
    ]],
    ["Books and stories", [
      ["Who wrote “Romeo and Juliet”?", "William Shakespeare"],
      ["What is the name of Harry Potter’s school?", "Hogwarts"],
      ["Which detective lives at 221B Baker Street?", "Sherlock Holmes"],
      ["Who wrote “Animal Farm” and “1984”?", "George Orwell"],
      ["Who wrote “Pride and Prejudice”?", "Jane Austen"]
    ]],
    ["The English language", [
      ["How many letters are there in the English alphabet?", "26"],
      ["Name the five vowels.", "a, e, i, o, u"],
      ["What does a British person call an “apartment”?", "a flat"],
      ["Which word is the plural of “sheep”?", "sheep"],
      ["Which letter is used most often in English?", "e"]
    ]]
  ]}
];
