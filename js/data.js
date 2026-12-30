/* =========================================================
   Story Worlds, Educational Question Banks & 16 Stickers
   ========================================================= */
window.GAME_DATA = {
  worlds: {
    princess: {
      id: 'princess',
      icon: '👑',
      banner: 'assets/world-princess.svg',
      avatar: '👸',
      speaker: { zh: '冰雪玫瑰小公主 艾琳', en: 'Princess Elin' },
      storyTitle: { zh: '點亮星光茶會的水晶燈！', en: 'Light Up the Starlight Chandelier!' },
      storyText: {
        zh: '太好了，小小魔法師你來了！城堡今晚要舉辦「星光玫瑰茶會」，可是水晶燈上的魔法數字寶石掉下來了。幫我算出正確的數字，就能點亮冰雪水晶燈，拿到第一顆星願水晶喔！',
        en: 'Hooray, little magician! Tonight is our Starlight Rose Tea Party, but the magic number gems fell off our chandelier. Help me solve the number puzzles to light up the castle and win a Starwish Crystal!'
      },
      hudTitle: { zh: '公主的魔法數學', en: 'Princess Magic Math' }
    },
    teenieping: {
      id: 'teenieping',
      icon: '💖',
      banner: 'assets/world-teenieping.svg',
      avatar: '🧚‍♀️',
      speaker: { zh: '粉紅愛心萌可 哈蒂', en: 'Hearty the Heart Fairy' },
      storyTitle: { zh: '收集愛心萌可的溫暖心情！', en: 'Fill the Heart Box with Kindness!' },
      storyText: {
        zh: '啾啾～我是愛心萌可！魔法愛心盒打開後，好多情緒小精靈跑進花園裡了。有的害羞、有的難過、有的生氣了。一起聽懂他們的心情，用最溫暖善良的方式陪伴他們吧！',
        en: 'Choo-choo! I am Hearty the Heart Fairy! Our Emotion Fairies fluttered into the garden—some feel shy, sad, or upset. Let’s listen to their feelings and choose kind, caring ways to help them smile!'
      },
      hudTitle: { zh: '愛心萌可心情任務', en: 'Heartsping Kindness Quest' }
    },
    spidey: {
      id: 'spidey',
      icon: '🕸️',
      banner: 'assets/world-spidey.svg',
      avatar: '🕷️',
      speaker: { zh: '蜘蛛小隊・小蜘蛛阿彼', en: 'Spidey & Amazing Friends' },
      storyTitle: { zh: '蛛絲出動！找回英文單字寶箱！', en: 'Go Webs Go! Rescue the Word Crates!' },
      storyText: {
        zh: '嘿！小隊夥伴準備好了嗎？淘氣機器人把城市的英文單字寶箱吊到高樓上去了！我和幽靈小關、邁爾斯需要你聽聽蛛絲對講機的英文發音，瞄準正確的寶箱發射蛛絲吧！',
        en: 'Hey team! A silly robot lifted the city’s English word crates into the sky! Ghost-Spider, Spin, and I need you to listen to our Web-Comms and shoot your web at the matching word crate!'
      },
      hudTitle: { zh: '蜘蛛小隊英文大搜查', en: 'Spidey Web Word Rescue' }
    },
    bridge: {
      id: 'bridge',
      icon: '🌈',
      banner: 'assets/world-bridge.svg',
      avatar: '🦄',
      speaker: { zh: '星願跨界英雄小隊', en: 'Princess, Fairies & Spidey Team' },
      storyTitle: { zh: '合力修復彩虹邏輯橋！', en: 'Rebuild the Rainbow Logic Bridge!' },
      storyText: {
        zh: '公主、愛心萌可和蜘蛛小隊全部集合啦！通往星願派對城堡的彩虹橋被迷霧打亂了。選擇「彩虹規律接龍」或「魔法記憶翻牌」，一起用超強腦力修復彩虹橋吧！',
        en: 'The Princess, Heart Fairies, and Spidey Team are all together! The Rainbow Bridge to the party castle is scrambled. Pick Pattern Bridge or Memory Match to rebuild it together!'
      },
      hudTitle: { zh: '彩虹邏輯橋大挑戰', en: 'Rainbow Logic Bridge' }
    }
  },

  /* ---------------- WORLD 2: EMOTION & CHARACTER (SEL) ---------------- */
  selQuestions: [
    {
      spriteName: { zh: '哭哭萌可', en: 'Teary Fairy' },
      face: '😢',
      prompt: {
        zh: '小精靈辛辛苦苦蓋好的積木城堡不小心倒了，眼眶紅紅的。他現在的心情是什麼？',
        en: 'The little fairy’s tall block castle accidentally tumbled down and tears are falling. How does he feel?'
      },
      options: [
        { emoji: '😢', text: { zh: '難過 (Sad)', en: 'Sad (難過)' }, correct: true },
        { emoji: '😆', text: { zh: '哈哈大笑 (Laughing)', en: 'Laughing (大笑)' }, correct: false },
        { emoji: '😴', text: { zh: '愛睏想睡 (Sleepy)', en: 'Sleepy (想睡)' }, correct: false }
      ],
      praise: {
        zh: '答對了！我們可以輕輕抱抱他，說：「沒關係，我陪你一起再蓋一座更棒的！」',
        en: 'Spot on! We can give him a gentle hug and say, "It’s okay, let’s build an even cooler castle together!"'
      }
    },
    {
      spriteName: { zh: '愛心萌可', en: 'Hearty Fairy' },
      face: '🥰',
      prompt: {
        zh: '在公園裡，你和小夥伴都想玩同一個盪鞦韆，可是只有一個位子，怎麼做最棒呢？',
        en: 'At the park, both you and your friend want to ride the only swing. What is the kindest thing to do?'
      },
      options: [
        { emoji: '🤝', text: { zh: '一起數到 20，輪流玩盪鞦韆！', en: 'Count to 20 and take turns on the swing!' }, correct: true },
        { emoji: '😤', text: { zh: '把好朋友推開，自己一直坐著', en: 'Push your friend away and keep it all to yourself' }, correct: false },
        { emoji: '🏃', text: { zh: '生氣跑走不跟任何人說話', en: 'Run away angrily without talking' }, correct: false }
      ],
      praise: {
        zh: '太棒了！懂得「輪流與分享」的小朋友，大家最喜歡跟你當好朋友！',
        en: 'Wonderful! Taking turns and sharing makes playtime fun for everyone!'
      }
    },
    {
      spriteName: { zh: '噗噗生氣萌可', en: 'Puffy Angry Fairy' },
      face: '😠',
      prompt: {
        zh: '生氣萌可因為畫畫不小心畫歪了，氣得臉都鼓起來了！怎麼幫他冷靜下來呢？',
        en: 'Puffy Fairy accidentally drew outside the lines and feels really angry! How can he calm down?'
      },
      options: [
        { emoji: '🌬️', text: { zh: '像吹泡泡一樣，深呼吸三次再慢慢試！', en: 'Take 3 slow deep breaths like blowing magic bubbles!' }, correct: true },
        { emoji: '🖍️', text: { zh: '把全部的蠟筆都丟到地上', en: 'Throw all the crayons onto the floor' }, correct: false },
        { emoji: '📢', text: { zh: '對旁邊的小精靈大聲亂叫', en: 'Shout loudly at the other fairies' }, correct: false }
      ],
      praise: {
        zh: '好聰明！深呼吸就像魔法泡泡，能把生氣的小火苗輕輕吹走喔！',
        en: 'So wise! Deep breaths work like magic bubbles to calm an angry heart!'
      }
    },
    {
      spriteName: { zh: '害羞萌可', en: 'Shy Fairy' },
      face: '😳',
      prompt: {
        zh: '花園來了好多新朋友，害羞萌可躲在花朵後面、臉紅紅的不敢打招呼。他是什麼心情？',
        en: 'New friends visited the garden, and this fairy is blushing and hiding behind a flower. How does she feel?'
      },
      options: [
        { emoji: '😳', text: { zh: '害羞緊張 (Shy)', en: 'Shy (害羞)' }, correct: true },
        { emoji: '😡', text: { zh: '非常生氣 (Angry)', en: 'Angry (生氣)' }, correct: false },
        { emoji: '🤩', text: { zh: '肚子很餓 (Hungry)', en: 'Hungry (肚子餓)' }, correct: false }
      ],
      praise: {
        zh: '你觀察得好仔細！我們可以微笑招招手，溫柔地邀請害羞萌可一起玩！',
        en: 'Great observation! A warm smile and a friendly wave helps shy friends feel welcome!'
      }
    },
    {
      spriteName: { zh: '閃亮萌可', en: 'Sparkle Fairy' },
      face: '🤗',
      prompt: {
        zh: '你在走廊跑得太快，不小心撞到同學，讓他的書本掉滿地。這時候應該怎麼做？',
        en: 'You ran too fast and accidentally bumped into a classmate, dropping their books. What should you do?'
      },
      options: [
        { emoji: '🙏', text: { zh: '馬上說「對不起，你還好嗎？」並幫忙撿書', en: 'Say "Sorry! Are you okay?" and help pick up the books' }, correct: true },
        { emoji: '🙈', text: { zh: '假裝沒看到，趕快跑走', en: 'Pretend you didn’t see and run away' }, correct: false },
        { emoji: '😝', text: { zh: '笑說誰叫他站在那裡', en: 'Laugh and blame them for standing there' }, correct: false }
      ],
      praise: {
        zh: '勇敢說對不起、主動幫忙撿書，這就是最有愛心的小小英雄！',
        en: 'Saying sorry and helping out shows true courage and kindness!'
      }
    },
    {
      spriteName: { zh: '勇氣萌可', en: 'Brave Fairy' },
      face: '😨',
      prompt: {
        zh: '晚上打雷轟隆隆，小精靈覺得黑黑的房間有點可怕，縮在被子裡。哪句話最能幫他變勇敢？',
        en: 'Thunder booms outside and the dark room feels scary. What helps the little fairy feel brave?'
      },
      options: [
        { emoji: '🌟', text: { zh: '開一盞小夜燈，抱著安撫玩偶說「我好安全！」', en: 'Turn on a cozy nightlight, hug a plushie, and say "I am safe!"' }, correct: true },
        { emoji: '👻', text: { zh: '一直講更可怕的鬼故事嚇自己', en: 'Tell even scarier stories' }, correct: false },
        { emoji: '🚫', text: { zh: '不敢告訴爸爸媽媽自己的害怕', en: 'Hide your feelings and never tell Mom or Dad' }, correct: false }
      ],
      praise: {
        zh: '沒錯！每個人都會有害怕的時候，說出來並找讓自己安心的方法，就是超勇敢的表現！',
        en: 'Yes! Everyone feels scared sometimes—sharing your feelings and finding comfort is super brave!'
      }
    },
    {
      spriteName: { zh: '甜甜萌可', en: 'Sweet Fairy' },
      face: '🥳',
      prompt: {
        zh: '甜甜萌可練習騎腳踏車好幾天，今天終於自己騎成功了！他臉上亮晶晶的是什麼心情？',
        en: 'Sweet Fairy practiced riding her bike for days and finally rode all by herself! How does she feel?'
      },
      options: [
        { emoji: '🥳', text: { zh: '開心又有成就感 (Proud & Happy)', en: 'Proud & Happy (開心有成就感)' }, correct: true },
        { emoji: '😢', text: { zh: '傷心想哭 (Sad)', en: 'Sad (傷心)' }, correct: false },
        { emoji: '😨', text: { zh: '非常害怕 (Scared)', en: 'Scared (害怕)' }, correct: false }
      ],
      praise: {
        zh: '耶！努力練習後成功真的超有成就感，幫甜甜萌可拍拍手！',
        en: 'Yay! Practicing hard and succeeding feels amazing—let’s cheer for her!'
      }
    },
    {
      spriteName: { zh: '禮貌萌可', en: 'Polite Fairy' },
      face: '😊',
      prompt: {
        zh: '你想借好朋友的彩色筆來畫彩虹，怎麼說最有禮貌呢？',
        en: 'You want to borrow your friend’s sparkly marker to draw a rainbow. What is the polite way to ask?'
      },
      options: [
        { emoji: '💬', text: { zh: '「請問可以借我畫一下彩虹嗎？謝謝你！」', en: '"May I please borrow this to draw a rainbow? Thank you!"' }, correct: true },
        { emoji: '🖐️', text: { zh: '不問一聲就直接從桌上搶過來', en: 'Grab it off their desk without asking' }, correct: false },
        { emoji: '😠', text: { zh: '大喊「快點給我！」', en: 'Shout "Give it to me right now!"' }, correct: false }
      ],
      praise: {
        zh: '「請」和「謝謝」是最棒的魔法咒語，會讓愛心盒閃閃發光喔！',
        en: '"Please" and "Thank you" are the strongest kindness magic words!'
      }
    }
  ],

  /* ---------------- WORLD 3: SPIDEY ENGLISH VOCABULARY ---------------- */
  englishWords: [
    { word: 'APPLE',   zh: '蘋果',   emoji: '🍎', missIdx: 0 },
    { word: 'STAR',    zh: '星星',   emoji: '⭐', missIdx: 2 },
    { word: 'CASTLE',  zh: '城堡',   emoji: '🏰', missIdx: 0 },
    { word: 'RAINBOW', zh: '彩虹',   emoji: '🌈', missIdx: 0 },
    { word: 'SPIDER',  zh: '蜘蛛',   emoji: '🕷️', missIdx: 0 },
    { word: 'HEART',   zh: '愛心',   emoji: '💖', missIdx: 0 },
    { word: 'CROWN',   zh: '皇冠',   emoji: '👑', missIdx: 2 },
    { word: 'BOOK',    zh: '書本',   emoji: '📖', missIdx: 0 },
    { word: 'CAT',     zh: '貓咪',   emoji: '🐱', missIdx: 1 },
    { word: 'DOG',     zh: '小狗',   emoji: '🐶', missIdx: 1 },
    { word: 'SUN',     zh: '太陽',   emoji: '☀️', missIdx: 1 },
    { word: 'MOON',    zh: '月亮',   emoji: '🌙', missIdx: 0 },
    { word: 'CAKE',    zh: '蛋糕',   emoji: '🎂', missIdx: 1 },
    { word: 'FLOWER',  zh: '花朵',   emoji: '🌸', missIdx: 0 },
    { word: 'ROCKET',  zh: '火箭',   emoji: '🚀', missIdx: 0 },
    { word: 'FISH',    zh: '小魚',   emoji: '🐠', missIdx: 0 },
    { word: 'BIRD',    zh: '小鳥',   emoji: '🐦', missIdx: 0 },
    { word: 'TREE',    zh: '大樹',   emoji: '🌳', missIdx: 0 },
    { word: 'HAPPY',   zh: '開心',   emoji: '😊', missIdx: 1 },
    { word: 'ICE',     zh: '冰雪',   emoji: '❄️', missIdx: 0 },
    { word: 'GIFT',    zh: '禮物',   emoji: '🎁', missIdx: 0 },
    { word: 'BEAR',    zh: '小熊',   emoji: '🧸', missIdx: 0 },
    { word: 'MILK',    zh: '牛奶',   emoji: '🥛', missIdx: 0 },
    { word: 'BALL',    zh: '球',     emoji: '⚽', missIdx: 1 }
  ],

  /* ---------------- WORLD 4B: MEMORY MATCH CARDS ---------------- */
  memoryDeck: [
    { id: 'crown',    emoji: '👑', zh: '公主皇冠', en: 'Crown' },
    { id: 'heart',    emoji: '💖', zh: '愛心寶石', en: 'Heart Gem' },
    { id: 'web',      emoji: '🕸️', zh: '魔法蛛絲', en: 'Spider Web' },
    { id: 'snowflake',emoji: '❄️', zh: '冰雪結晶', en: 'Snowflake' },
    { id: 'rose',     emoji: '🌹', zh: '玫瑰魔法', en: 'Magic Rose' },
    { id: 'unicorn',  emoji: '🦄', zh: '彩虹獨角獸', en: 'Unicorn' },
    { id: 'wand',     emoji: '🪄', zh: '星願魔杖', en: 'Star Wand' },
    { id: 'rainbow',  emoji: '🌈', zh: '彩虹橋',   en: 'Rainbow' }
  ],

  /* ---------------- 16 COLLECTIBLE STICKERS ---------------- */
  stickers: [
    { id: 's1',  world: 'princess',   emoji: '👸', zh: '冰雪小公主', en: 'Ice Princess' },
    { id: 's2',  world: 'princess',   emoji: '👑', zh: '閃亮星皇冠', en: 'Star Tiara' },
    { id: 's3',  world: 'princess',   emoji: '🏰', zh: '玫瑰水晶堡', en: 'Crystal Castle' },
    { id: 's4',  world: 'princess',   emoji: '❄️', zh: '魔法雪花',   en: 'Magic Snowflake' },
    { id: 's5',  world: 'teenieping', emoji: '🧚‍♀️', zh: '愛心萌可',   en: 'Heart Fairy' },
    { id: 's6',  world: 'teenieping', emoji: '💖', zh: '粉紅愛心鑽', en: 'Heart Jewel' },
    { id: 's7',  world: 'teenieping', emoji: '🌸', zh: '微笑花精靈', en: 'Blossom Sprite' },
    { id: 's8',  world: 'teenieping', emoji: '🧁', zh: '甜甜魔法杯', en: 'Sweet Cupcake' },
    { id: 's9',  world: 'spidey',     emoji: '🕷️', zh: '蜘蛛小英雄', en: 'Spidey Hero' },
    { id: 's10', world: 'spidey',     emoji: '🕸️', zh: '銀色大蛛網', en: 'Super Web' },
    { id: 's11', world: 'spidey',     emoji: '⚡', zh: '電光能量閃', en: 'Electric Zap' },
    { id: 's12', world: 'spidey',     emoji: '🚀', zh: '城市守護艇', en: 'City Cruiser' },
    { id: 's13', world: 'bridge',     emoji: '🦄', zh: '星願獨角獸', en: 'Star Unicorn' },
    { id: 's14', world: 'bridge',     emoji: '🌈', zh: '彩虹魔法橋', en: 'Rainbow Bridge' },
    { id: 's15', world: 'bridge',     emoji: '🪄', zh: '奇蹟許願杖', en: 'Wish Wand' },
    { id: 's16', world: 'bridge',     emoji: '🏆', zh: '星願大獎盃', en: 'Starwish Trophy' }
  ]
};
