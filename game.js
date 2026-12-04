window.GAME = {
 "title": "The Harbour Light Case",
 "brief": [
  "Victor Hale, owner of The Harbour Light, was found dead in his office at ten past midnight. He was struck with the brass lamp from his desk. The safe was open and the ledger was gone.",
  "Five people were in the club that night. Question each of them, check what they say against the others, and name the killer."
 ],
 "killer": "ruth",
 "reveal": "Ruth Ashby had been taking money from the club for eleven years. Victor had an auditor coming on Monday, so at quarter past eleven she drove back, let herself in by the side door and went for the ledger. Victor caught her at the safe. She hit him with the lamp from his desk and left the way she came.",
 "suspects": [
  {
   "id": "pryce",
   "name": "Sgt. Owen Pryce",
   "short": "Pryce",
   "role": "Off-duty police sergeant",
   "they": [
    "he",
    "him",
    "his"
   ],
   "place": "Interview room 2. Saturday, 3:40 am.",
   "still": "media/pryce/still.png",
   "idle": "media/pryce/idle.mp4",
   "opening": {
    "text": "Twenty-two years I've been doing this job, and I've never once sat on this side of the table. So go on. Ask what you've got to ask.",
    "clip": "media/pryce/opening.mp4",
    "speechStarts": 0.4,
    "speechEnds": 10.16
   },
   "questions": [
    {
     "id": "pryce.q1",
     "label": "Why he was at the club",
     "ask": "Sergeant. You were at the Harbour Light on Friday night. Why?",
     "askAudio": {
      "audio": "media/pryce/det_why.mp3",
      "seconds": 4.28
     },
     "text": "I was off duty. I went in for a drink, that's all. I like the... I like the music they have on a Friday. There's nothing more to it than that.",
     "clip": "media/pryce/why.mp4",
     "speechStarts": 0.4,
     "speechEnds": 10.17,
     "lie": true,
     "proof": "danny.q2",
     "caught": {
      "press": "Kerr says you come in for an envelope. Every Friday.",
      "pressAudio": {
       "audio": "media/pryce/det_press.mp3",
       "seconds": 3.4
      },
      "text": "All right. Fine. Victor paid me to keep an eye on the place. Cash, every Friday. I'm not proud of it. But that doesn't make me a killer.",
      "clip": "media/pryce/caught.mp4",
      "speechStarts": 0.4,
      "speechEnds": 12.32
     }
    },
    {
     "id": "pryce.q2",
     "label": "When he arrived",
     "ask": "What time did you get there?",
     "askAudio": {
      "audio": "media/pryce/det_when.mp3",
      "seconds": 1.4
     },
     "text": "About half ten.",
     "clip": "media/pryce/when.mp4",
     "speechStarts": 0.4,
     "speechEnds": 1.56,
     "lie": false,
     "proof": null
    },
    {
     "id": "pryce.q3",
     "label": "The back corridor",
     "ask": "Who did you see in the back corridor?",
     "askAudio": {
      "audio": "media/pryce/det_corridor.mp3",
      "seconds": 1.83
     },
     "text": "Felix Marr. The bandleader. About half eleven, he was stood outside Victor's office with his ear against the door. Saw me, and he couldn't get away fast enough.",
     "clip": "media/pryce/corridor.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.01,
     "lie": false,
     "proof": null
    },
    {
     "id": "pryce.q4",
     "label": "What Victor told him",
     "ask": "What did Victor say to you that night?",
     "askAudio": {
      "audio": "media/pryce/det_victor.mp3",
      "seconds": 2.09
     },
     "text": "He told me somebody had been at his books. For years, he reckoned. He had an auditor coming in on Monday, and he said he'd have a name by then.",
     "clip": "media/pryce/victor.mp4",
     "speechStarts": 0.4,
     "speechEnds": 9.92,
     "lie": false,
     "proof": null
    },
    {
     "id": "pryce.q5",
     "label": "Finding the body",
     "ask": "You found him.",
     "askAudio": {
      "audio": "media/pryce/det_found.mp3",
      "seconds": 2.3
     },
     "text": "About ten past midnight. The office door was open, so I looked in. He was on the floor, next to that lamp of his. I'd known him twenty years.",
     "clip": "media/pryce/found.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.47,
     "lie": false,
     "proof": null
    }
   ]
  },
  {
   "id": "danny",
   "name": "Danny Kerr",
   "short": "Kerr",
   "role": "Doorman",
   "they": [
    "he",
    "him",
    "his"
   ],
   "place": "The Harbour Light, front bar. Saturday, 2:15 am.",
   "still": "media/danny/still.png",
   "idle": "media/danny/idle.mp4",
   "opening": {
    "text": "Look, I've been on my feet since six. Can we just get this done? I've told your lot everything already.",
    "clip": "media/danny/open.mp4",
    "speechStarts": 0.4,
    "speechEnds": 8.17
   },
   "questions": [
    {
     "id": "danny.q1",
     "label": "Leaving the door",
     "ask": "Did you leave the front door at any point?",
     "askAudio": {
      "audio": "media/danny/ask_q1.mp3",
      "seconds": 2.3
     },
     "text": "No. I was on that step all night. That's the job. You stand there, and you don't move.",
     "clip": "media/danny/q1.mp4",
     "speechStarts": 0.4,
     "speechEnds": 8.68,
     "lie": true,
     "proof": "felix.q2",
     "caught": {
      "press": "Felix Marr walked past your step at twenty past eleven. It was empty.",
      "pressAudio": {
       "audio": "media/danny/press_q1.mp3",
       "seconds": 5.0
      },
      "text": "All right. I went round the side for a smoke. Ten minutes, that's all. Please don't tell the agency. I'll lose my badge.",
      "clip": "media/danny/c1.mp4",
      "speechStarts": 0.4,
      "speechEnds": 9.62
     }
    },
    {
     "id": "danny.q2",
     "label": "Who came in late",
     "ask": "Who came in late on?",
     "askAudio": {
      "audio": "media/danny/ask_q2.mp3",
      "seconds": 1.35
     },
     "text": "Late on? Just Sergeant Pryce, about half ten. He comes in every Friday for his envelope. Everyone knows that.",
     "clip": "media/danny/q2.mp4",
     "speechStarts": 0.4,
     "speechEnds": 9.23,
     "lie": false,
     "proof": null
    },
    {
     "id": "danny.q3",
     "label": "Ruth leaving",
     "ask": "Did you see Ruth Ashby leave?",
     "askAudio": {
      "audio": "media/danny/ask_q3.mp3",
      "seconds": 2.0
     },
     "text": "Ruth? No. She never uses the front. She goes out the side at ten, same as every night.",
     "clip": "media/danny/q3.mp4",
     "speechStarts": 0.4,
     "speechEnds": 8.25,
     "lie": false,
     "proof": null
    },
    {
     "id": "danny.q4",
     "label": "Cars after eleven",
     "ask": "Any cars near the club after eleven?",
     "askAudio": {
      "audio": "media/danny/ask_q4.mp3",
      "seconds": 2.03
     },
     "text": "Yeah. One. A little blue car turned down the side alley, about quarter past eleven. I remember thinking, who parks down there at that time of night?",
     "clip": "media/danny/q4.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.27,
     "lie": false,
     "proof": null
    },
    {
     "id": "danny.q5",
     "label": "Victor this week",
     "ask": "What was Victor like this week?",
     "askAudio": {
      "audio": "media/danny/ask_q5.mp3",
      "seconds": 1.76
     },
     "text": "In a mood. All week. Snapping at everyone.",
     "clip": "media/danny/q5.mp4",
     "speechStarts": 0.4,
     "speechEnds": 5.23,
     "lie": false,
     "proof": null
    }
   ]
  },
  {
   "id": "lena",
   "name": "Lena Voss",
   "short": "Voss",
   "role": "Singer",
   "they": [
    "she",
    "her",
    "her"
   ],
   "place": "The Harbour Light, dressing room. Saturday, 1:30 am.",
   "still": "media/lena/still.png",
   "idle": "media/lena/idle.mp4",
   "opening": {
    "text": "Is this going to take long? I've been in this dress since eight o'clock. No, I'm sorry. Go on. Poor Victor.",
    "clip": "media/lena/open.mp4",
    "speechStarts": 0.4,
    "speechEnds": 9.49
   },
   "questions": [
    {
     "id": "lena.q1",
     "label": "When the lights went",
     "ask": "Where were you when the lights went out?",
     "askAudio": {
      "audio": "media/lena/ask_q1.mp3",
      "seconds": 2.08
     },
     "text": "On stage, darling. I was on from eleven till midnight. When the lights went, I just kept singing in the dark. What else can you do?",
     "clip": "media/lena/q1.mp4",
     "speechStarts": 0.4,
     "speechEnds": 9.87,
     "lie": false,
     "proof": null
    },
    {
     "id": "lena.q2",
     "label": "What time",
     "ask": "What time was that?",
     "askAudio": {
      "audio": "media/lena/ask_q2.mp3",
      "seconds": 1.18
     },
     "text": "Twenty to twelve. Right in the middle of my best number. Two whole minutes of black.",
     "clip": "media/lena/q2.mp4",
     "speechStarts": 0.4,
     "speechEnds": 7.63,
     "lie": false,
     "proof": null
    },
    {
     "id": "lena.q3",
     "label": "Her and Victor",
     "ask": "How were things between you and Victor?",
     "askAudio": {
      "audio": "media/lena/ask_q3.mp3",
      "seconds": 2.05
     },
     "text": "Victor adored me. Three years I've sung in that club, and we never had a cross word. Not one.",
     "clip": "media/lena/q3.mp4",
     "speechStarts": 0.4,
     "speechEnds": 8.44,
     "lie": true,
     "proof": "felix.q4",
     "caught": {
      "press": "Felix says Victor sacked you on Thursday.",
      "pressAudio": {
       "audio": "media/lena/press_q3.mp3",
       "seconds": 2.72
      },
      "text": "Fine. He let me go on Thursday. By text, would you believe. Three years. And I still went on and sang for him.",
      "clip": "media/lena/c3.mp4",
      "speechStarts": 0.4,
      "speechEnds": 10.28
     }
    },
    {
     "id": "lena.q4",
     "label": "The side door key",
     "ask": "Who has a key to the side door?",
     "askAudio": {
      "audio": "media/lena/ask_q4.mp3",
      "seconds": 1.86
     },
     "text": "Just the two. Victor had one, and Ruth has the other. She parks that little blue car of hers right beside it.",
     "clip": "media/lena/q4.mp4",
     "speechStarts": 0.4,
     "speechEnds": 8.42,
     "lie": false,
     "proof": null
    },
    {
     "id": "lena.q5",
     "label": "The band's break",
     "ask": "Was the band with you for the whole set?",
     "askAudio": {
      "audio": "media/lena/ask_q5.mp3",
      "seconds": 2.03
     },
     "text": "No. They took a break at about twenty past eleven, and I did two songs with just the piano. Felix came back looking like he'd seen a ghost.",
     "clip": "media/lena/q5.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.45,
     "lie": false,
     "proof": null
    }
   ]
  },
  {
   "id": "felix",
   "name": "Felix Marr",
   "short": "Marr",
   "role": "Bandleader",
   "they": [
    "he",
    "him",
    "his"
   ],
   "place": "The Harbour Light, the stage. Saturday, 2:50 am.",
   "still": "media/felix/still.png",
   "idle": "media/felix/idle.mp4",
   "opening": {
    "text": "First time I've had an audience this small. Go on, then. What do you want to know?",
    "clip": "media/felix/open.mp4",
    "speechStarts": 0.4,
    "speechEnds": 5.68
   },
   "questions": [
    {
     "id": "felix.q1",
     "label": "The back corridor",
     "ask": "What were you doing in the back corridor at half past eleven?",
     "askAudio": {
      "audio": "media/felix/ask_q1.mp3",
      "seconds": 3.03
     },
     "text": "Half eleven? I was looking for the gents, pal. Twenty years I've played that club, and I still can't find the... Look. I never went near his door. Ask anybody.",
     "clip": "media/felix/q1.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.14,
     "lie": true,
     "proof": "pryce.q3",
     "caught": {
      "press": "Sergeant Pryce saw you with your ear against the door.",
      "pressAudio": {
       "audio": "media/felix/press_q1.mp3",
       "seconds": 3.06
      },
      "text": "All right, all right. I went to ask him for our money. I heard the shouting, and I lost my nerve. I never even knocked.",
      "clip": "media/felix/c1.mp4",
      "speechStarts": 0.4,
      "speechEnds": 9.95
     }
    },
    {
     "id": "felix.q2",
     "label": "The front step",
     "ask": "Did you pass the front door on your break?",
     "askAudio": {
      "audio": "media/felix/ask_q2.mp3",
      "seconds": 2.11
     },
     "text": "Yeah, about twenty past eleven. And the step was empty. Danny never leaves that door. I've seen him stand there in the snow. But he wasn't there.",
     "clip": "media/felix/q2.mp4",
     "speechStarts": 0.4,
     "speechEnds": 11.31,
     "lie": false,
     "proof": null
    },
    {
     "id": "felix.q3",
     "label": "The office",
     "ask": "Did you hear anything from Victor's office?",
     "askAudio": {
      "audio": "media/felix/ask_q3.mp3",
      "seconds": 2.4
     },
     "text": "Victor, shouting. You could hear him from the end of the corridor. And a woman answering him. Quiet. Very calm. It wasn't Lena. Lena was on stage.",
     "clip": "media/felix/q3.mp4",
     "speechStarts": 0.4,
     "speechEnds": 12.29,
     "lie": false,
     "proof": null
    },
    {
     "id": "felix.q4",
     "label": "The band's money",
     "ask": "Did Victor owe the band money?",
     "askAudio": {
      "audio": "media/felix/ask_q4.mp3",
      "seconds": 1.95
     },
     "text": "Six weeks' worth. And then on Thursday he sacked Lena to save himself a few quid. You try telling five musicians the money's coming.",
     "clip": "media/felix/q4.mp4",
     "speechStarts": 0.4,
     "speechEnds": 9.45,
     "lie": false,
     "proof": null
    },
    {
     "id": "felix.q5",
     "label": "His time there",
     "ask": "How long have you played there?",
     "askAudio": {
      "audio": "media/felix/ask_q5.mp3",
      "seconds": 1.43
     },
     "text": "Twenty years. On and off.",
     "clip": "media/felix/q5.mp4",
     "speechStarts": 0.4,
     "speechEnds": 2.84,
     "lie": false,
     "proof": null
    }
   ]
  },
  {
   "id": "ruth",
   "name": "Ruth Ashby",
   "short": "Ashby",
   "role": "Bookkeeper",
   "they": [
    "she",
    "her",
    "her"
   ],
   "place": "Ruth Ashby's flat, Calder Row. Saturday, 5:10 am.",
   "still": "media/ruth/still.png",
   "idle": "media/ruth/idle.mp4",
   "opening": {
    "text": "I've already given a statement to the officer at the club. But of course. Whatever helps.",
    "clip": "media/ruth/open.mp4",
    "speechStarts": 0.4,
    "speechEnds": 6.24
   },
   "questions": [
    {
     "id": "ruth.q1",
     "label": "When she left",
     "ask": "What time did you leave the club?",
     "askAudio": {
      "audio": "media/ruth/ask_q1.mp3",
      "seconds": 1.56
     },
     "text": "Ten o'clock. I went out by the side door and locked it behind me. I always do.",
     "clip": "media/ruth/q1.mp4",
     "speechStarts": 0.4,
     "speechEnds": 6.39,
     "lie": false,
     "proof": null
    },
    {
     "id": "ruth.q2",
     "label": "The safe",
     "ask": "When did you last see the safe?",
     "askAudio": {
      "audio": "media/ruth/ask_q2.mp3",
      "seconds": 1.85
     },
     "text": "At twenty to ten, when I put the ledger away. I shut it myself. Victor was at his desk, and he didn't even look up.",
     "clip": "media/ruth/q2.mp4",
     "speechStarts": 0.4,
     "speechEnds": 8.48,
     "lie": false,
     "proof": null
    },
    {
     "id": "ruth.q3",
     "label": "Half past eleven",
     "ask": "Where were you at half past eleven?",
     "askAudio": {
      "audio": "media/ruth/ask_q3.mp3",
      "seconds": 1.93
     },
     "text": "At home. It's about twenty minutes in the car. I made some tea, I listened to the radio for a while, and I was in bed by eleven.",
     "clip": "media/ruth/q3.mp4",
     "speechStarts": 0.4,
     "speechEnds": 9.19,
     "lie": true,
     "proof": "danny.q4",
     "caught": {
      "press": "Your car was in the side alley at quarter past eleven.",
      "pressAudio": {
       "audio": "media/ruth/press_q3.mp3",
       "seconds": 3.19
      },
      "text": "Yes. All right. I did go back. I'd left my glasses on my desk. I was in and out in five minutes, and I didn't see Victor.",
      "clip": "media/ruth/c3.mp4",
      "speechStarts": 0.4,
      "speechEnds": 11.5
     }
    },
    {
     "id": "ruth.q4",
     "label": "Her figures",
     "ask": "Did Victor ever question your figures?",
     "askAudio": {
      "audio": "media/ruth/ask_q4.mp3",
      "seconds": 2.35
     },
     "text": "No. Never. I've kept those books for eleven years, and he never once asked me to explain a number. He trusted me.",
     "clip": "media/ruth/q4.mp4",
     "speechStarts": 0.4,
     "speechEnds": 10.75,
     "lie": true,
     "proof": "pryce.q4",
     "caught": {
      "press": "Victor told Sergeant Pryce someone had been at his books.",
      "pressAudio": {
       "audio": "media/ruth/press_q4.mp3",
       "seconds": 3.55
      },
      "text": "He asked me about one entry. On Thursday. One, in eleven years. I told him I'd have an answer for him by Monday.",
      "clip": "media/ruth/c4.mp4",
      "speechStarts": 0.4,
      "speechEnds": 9.65
     }
    },
    {
     "id": "ruth.q5",
     "label": "The side door key",
     "ask": "Who has a key to the side door?",
     "askAudio": {
      "audio": "media/ruth/ask_q5.mp3",
      "seconds": 1.87
     },
     "text": "Victor. And me.",
     "clip": "media/ruth/q5.mp4",
     "speechStarts": 0.4,
     "speechEnds": 2.36,
     "lie": false,
     "proof": null
    }
   ]
  }
 ]
};
