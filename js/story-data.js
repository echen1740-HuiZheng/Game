/* =========================================================
   Episodic Interactive Storybook Script, Cast & Game Banks
   ========================================================= */
window.STORY_DATA = {
  characters: {
    princess: {
      id: 'princess',
      portrait: 'assets/char-princess.jpg',
      anim: 'anim-royal',
      name: { zh: '👑 冰雪玫瑰公主 艾琳', en: '👑 Princess Elin' },
      greet: { zh: '你好呀，小小魔法師！我是艾琳公主，一起點亮城堡吧！', en: 'Hello, little magician! I am Princess Elin! Let’s sparkle!' }
    },
    hearty: {
      id: 'hearty',
      portrait: 'assets/char-hearty.jpg',
      anim: 'anim-fairy',
      name: { zh: '💖 愛心萌可 哈蒂', en: '💖 Hearty the Heart Fairy' },
      greet: { zh: '啾啾～我是粉紅愛心萌可哈蒂！最喜歡跟你一起玩了！', en: 'Choo-choo! I am Hearty the Heart Fairy! So happy to play with you!' }
    },
    spidey: {
      id: 'spidey',
      portrait: 'assets/char-spidey.jpg',
      anim: 'anim-web',
      name: { zh: '🕷️ 小蜘蛛 彼得', en: '🕷️ Spidey' },
      greet: { zh: '嘿！我是小蜘蛛彼得！準備好發射蛛絲了嗎？Go Webs Go！', en: 'Hey team! I’m Spidey! Ready to sling some webs? Go Webs Go!' }
    },
    ghost: {
      id: 'ghost',
      portrait: 'assets/char-ghost.jpg',
      anim: 'anim-web',
      name: { zh: '🕸️ 幽靈蜘蛛 關', en: '🕸️ Ghost-Spider' },
      greet: { zh: '哈囉夥伴！我是幽靈蜘蛛關，跟著音樂節奏一起出發吧！', en: 'Hi friend! I’m Ghost-Spider! Let’s swing into adventure!' }
    },
    spin: {
      id: 'spin',
      portrait: 'assets/char-spin.jpg',
      anim: 'anim-web',
      name: { zh: '⚡ 電光蜘蛛 邁爾斯', en: '⚡ Spin (Miles)' },
      greet: { zh: '耶！我是電光邁爾斯！電光蛛絲隨時準備幫忙！', en: 'Yeah! I’m Spin! My electro-webs are charged and ready!' }
    }
  },

  scenes: {
    prologue: 'assets/scene-prologue.jpg',
    princess: 'assets/scene-princess.jpg',
    teenieping: 'assets/scene-teenieping.jpg',
    spidey: 'assets/scene-spidey.jpg',
    bridge: 'assets/scene-bridge.jpg'
  },

  /* =========================================================
     MULTI-BEAT STORY EPISODES WITH INTEGRATED MINI-GAMES
     Each chapter has a sequence of steps:
       - type: 'dialogue' (animated 3D scene + character portrait + optional interactive choices!)
       - type: 'minigame' (2-3 questions or memory board seamlessly embedded in the story!)
     ========================================================= */
  chapters: {
    prologue: {
      id: 'prologue',
      nextChapter: 'princess',
      icon: '🌳',
      title: { zh: '序幕：星願樹的奇蹟', en: 'Prologue: The Starwish Tree' },
      steps: [
        {
          type: 'dialogue', scene: 'prologue', speaker: 'princess', mood: '✨',
          text: {
            zh: '歡迎來到星願王國！今晚太陽下山後，我們原本要在彩虹星願樹下舉辦最盛大的派對，可是……',
            en: 'Welcome to the Starwish Kingdom! Tonight we planned a grand party under the Rainbow Starwish Tree, but...'
          }
        },
        {
          type: 'dialogue', scene: 'prologue', speaker: 'hearty', mood: '😲',
          text: {
            zh: '啾啾～大事不好了！剛才一陣調皮的魔法旋風吹過，把樹上四顆發光的「星願水晶」全都吹散到不同世界裡去了！',
            en: 'Choo-choo! Oh no! A mischievous magic breeze blew the four glowing Starwish Crystals away into different worlds!'
          }
        },
        {
          type: 'dialogue', scene: 'prologue', speaker: 'spidey', mood: '💪',
          text: {
            zh: '別擔心！蜘蛛小隊隨時準備出動！我們只需要一位最聰明、最有愛心的「小小星願隊長」帶我們一起找回水晶——就是你喔！',
            en: 'Don’t worry! Team Spidey is ready to swing into action! We just need a super smart and kind Starwish Captain to lead us—that’s YOU!'
          },
          choices: [
            { zh: '✨ 我準備好了！一起去公主城堡吧！', en: '✨ I’m ready! Let’s head to the Princess Castle!' },
            { zh: '🌟 沒問題！把四顆水晶通通找回來！', en: '🌟 Let’s go find all four crystals together!' }
          ]
        }
      ]
    },

    princess: {
      id: 'princess',
      nextChapter: 'teenieping',
      icon: '👑',
      title: { zh: '第 1 章：冰雪玫瑰城堡', en: 'Ch. 1: Ice & Rose Castle' },
      steps: [
        {
          type: 'dialogue', scene: 'princess', speaker: 'princess', mood: '🌟',
          text: {
            zh: '歡迎來到我的冰雪玫瑰大廳！你看，頭頂的魔法水晶燈暗掉了，因為發光的「數字寶石」都被旋風吹到地板上啦！',
            en: 'Welcome to my Ice and Rose Palace Hall! Look up—our crystal chandelier went dim because its magic number gems scattered everywhere!'
          }
        },
        {
          type: 'dialogue', scene: 'princess', speaker: 'hearty', mood: '💖',
          text: {
            zh: '艾琳公主別擔心，啾啾！小小隊長最會算魔法數字了！只要算對寶石的數量，就可以幫你把水晶燈點亮喔！',
            en: 'Don’t worry, Princess Elin! Choo-choo! Our little Captain is amazing at magic numbers and can help light up the chandelier!'
          }
        },
        {
          type: 'minigame', scene: 'princess', guide: 'princess', game: 'math', variant: 'basic', count: 2,
          tag: { zh: '💎 段落任務 1：點亮水晶燈第一層', en: '💎 Story Quest 1: Light the Crystal Tier' }
        },
        {
          type: 'dialogue', scene: 'princess', speaker: 'princess', mood: '🥳',
          text: {
            zh: '哇啊！你看金色和冰藍色的星光亮起來了！可是最中間那顆「冰雪星願水晶」被魔法鎖住了，我們再解開兩道數字謎題吧！',
            en: 'Whoa! Look at the golden-blue sparkles lighting up! Just two more magic number puzzles to unlock the center Ice Crystal!'
          }
        },
        {
          type: 'minigame', scene: 'princess', guide: 'princess', game: 'math', variant: 'advanced', count: 2,
          tag: { zh: '👑 段落任務 2：解鎖冰雪星願水晶', en: '👑 Story Quest 2: Unlock the Ice Crystal' }
        },
        {
          type: 'dialogue', scene: 'princess', speaker: 'princess', mood: '💎',
          text: {
            zh: '太神奇了！整座冰雪玫瑰城堡都亮晶晶的！謝謝你幫我們找回第一顆「💎 冰雪星願水晶」！接下來一起去愛心萌可的花園吧！',
            en: 'Magical! The whole palace is sparkling bright! Thank you for rescuing the Ice Starwish Crystal! Next stop: Hearty’s Garden!'
          }
        }
      ]
    },

    teenieping: {
      id: 'teenieping',
      nextChapter: 'spidey',
      icon: '💖',
      title: { zh: '第 2 章：愛心萌可的心情花園', en: 'Ch. 2: Heartsping’s Garden' },
      steps: [
        {
          type: 'dialogue', scene: 'teenieping', speaker: 'hearty', mood: '🌸',
          text: {
            zh: '啾啾～歡迎來到飄浮在雲朵上的愛心花語花園！這裡原本充滿笑聲，但黃金愛心盒被吹開後，好多小精靈因為心情亂糟糟而躲起來了！',
            en: 'Choo-choo! Welcome to our floating Heart Blossom Garden! The golden Heart Box opened and our little fairies got their feelings all jumbled up!'
          }
        },
        {
          type: 'dialogue', scene: 'teenieping', speaker: 'ghost', mood: '🕸️',
          text: {
            zh: '我的蜘蛛感應聽到了！花叢裡有哭哭的小精靈，還有因為畫壞圖畫而鼓起臉生氣的小精靈呢！我們要怎麼安慰他們？',
            en: 'My Spider-Sense hears them! Some fairies are crying behind the roses, and one got upset about a drawing. How can we help them?'
          }
        },
        {
          type: 'dialogue', scene: 'teenieping', speaker: 'hearty', mood: '💖',
          text: {
            zh: '只要細心讀懂小精靈的心情，做出溫暖善良的選擇，黃金愛心盒就會重新充滿愛心能量喔！小隊長，拜託你了！',
            en: 'If we understand their feelings and choose kind, caring actions, the Heart Box will glow again! Captain, let’s help them together!'
          }
        },
        {
          type: 'minigame', scene: 'teenieping', guide: 'hearty', game: 'sel', count: 2,
          tag: { zh: '💖 段落任務 1：聽懂小精靈的心情', en: '💖 Story Quest 1: Understand Feelings' }
        },
        {
          type: 'dialogue', scene: 'teenieping', speaker: 'hearty', mood: '🥰',
          text: {
            zh: '哇～黃金愛心盒飄出粉紅色的星星泡泡了！花壇那邊還有兩位害羞又緊張的小夥伴，一起用溫暖和勇氣陪伴他們吧！',
            en: 'Yay! Pink star bubbles are floating out of the Heart Box! Two more little friends near the fountain need our kindness and courage!'
          }
        },
        {
          type: 'minigame', scene: 'teenieping', guide: 'hearty', game: 'sel', count: 2,
          tag: { zh: '🌸 段落任務 2：分享溫暖與勇氣', en: '🌸 Story Quest 2: Share Kindness & Courage' }
        },
        {
          type: 'dialogue', scene: 'teenieping', speaker: 'hearty', mood: '🎉',
          text: {
            zh: '啾啾～所有小精靈都開心地轉圈圈啦！第二顆「💖 愛心情緒水晶」回到我們身邊了！快聽，對講機傳來蜘蛛小隊的呼叫！',
            en: 'Choo-choo! Every fairy is twirling with joy! We rescued the Heart Crystal! Wait—Spidey is calling on the Web-Comms!'
          }
        }
      ]
    },

    spidey: {
      id: 'spidey',
      nextChapter: 'bridge',
      icon: '🕸️',
      title: { zh: '第 3 章：蜘蛛小隊的城市守護', en: 'Ch. 3: Spidey City Rescue' },
      steps: [
        {
          type: 'dialogue', scene: 'spidey', speaker: 'spidey', mood: '🕷️',
          text: {
            zh: '呼叫星願小隊長！這裡是陽光城市上空！淘氣機器人把公園裡的「英文魔法寶箱」全都吊到雲朵旁邊去了！',
            en: 'Calling Starwish Captain! We’re swinging above Sunny City! A silly robot lifted all the golden English word chests into the sky!'
          }
        },
        {
          type: 'dialogue', scene: 'spidey', speaker: 'spin', mood: '⚡',
          text: {
            zh: '我的電光蛛絲已經充飽能量！可是每個寶箱都有英文密碼，要聽清楚對講機說的英文單字，才能發射蛛絲拉回來！',
            en: 'My electro-webs are charged up! Each treasure chest has an English word lock—listen closely to the Web-Comms to grab the right one!'
          }
        },
        {
          type: 'dialogue', scene: 'spidey', speaker: 'ghost', mood: '✨',
          text: {
            zh: '準備好了嗎？小隊長聽發音，我們一起瞄準寶箱——發射蛛絲！Go Webs Go！',
            en: 'Ready, Captain? Listen to the English word and aim with us—Go Webs Go!'
          }
        },
        {
          type: 'minigame', scene: 'spidey', guide: 'spidey', game: 'spidey', variant: 'listen', count: 2,
          tag: { zh: '🕸️ 段落任務 1：聽音發射蛛絲抓寶箱', en: '🕸️ Story Quest 1: Web-Shoot Listening' }
        },
        {
          type: 'dialogue', scene: 'spidey', speaker: 'spin', mood: '🤩',
          text: {
            zh: '太帥了！百分百命中！最後兩個黃金寶箱上面少了一個英文字母，小隊長幫我們把字母拼回來，就能拿到水晶了！',
            en: 'Awesome aim! The last two golden chests are missing one English letter—help us spell them to free the crystal!'
          }
        },
        {
          type: 'minigame', scene: 'spidey', guide: 'ghost', game: 'spidey', variant: 'spell', count: 2,
          tag: { zh: '⚡ 段落任務 2：蛛絲英文拼字解鎖', en: '⚡ Story Quest 2: Web Letter Spelling' }
        },
        {
          type: 'dialogue', scene: 'spidey', speaker: 'spidey', mood: '🏆',
          text: {
            zh: '耶！城市裡所有的寶箱都平安回來了！「🕸️ 蛛絲英文水晶」到手！大家全速出發，去彩虹水晶橋集合吧！',
            en: 'Woohoo! Every treasure chest is safe and the Web Crystal is ours! Team, let’s swing to the Rainbow Crystal Bridge!'
          }
        }
      ]
    },

    bridge: {
      id: 'bridge',
      nextChapter: null,
      icon: '🌈',
      title: { zh: '第 4 章：全員集合！彩虹橋派對', en: 'Ch. 4: Rainbow Bridge Finale' },
      steps: [
        {
          type: 'dialogue', scene: 'bridge', speaker: 'princess', mood: '🎆',
          text: {
            zh: '太好了，公主、愛心萌可和蜘蛛小隊終於全員集合在雲端上了！你看，彩虹水晶橋的盡頭就是正在放煙火的星願城堡！',
            en: 'We’re all together above the clouds! Look—the Starwish Party Castle is sparkling with fireworks at the end of the Rainbow Bridge!'
          }
        },
        {
          type: 'dialogue', scene: 'bridge', speaker: 'hearty', mood: '🌈',
          text: {
            zh: '可是橋上有三塊發光魔法磚不見了！只要找出圖案和數字的祕密規律，就能把彩虹橋一格一格修好喔！',
            en: 'Wait—three glowing rainbow tiles are missing! If we spot the secret pattern in the shapes and numbers, we can fix the bridge!'
          }
        },
        {
          type: 'minigame', scene: 'bridge', guide: 'hearty', game: 'pattern', count: 3,
          tag: { zh: '🌈 段落任務 1：找出規律修復彩虹橋', en: '🌈 Story Quest 1: Pattern Bridge Builder' }
        },
        {
          type: 'dialogue', scene: 'bridge', speaker: 'ghost', mood: '🃏',
          text: {
            zh: '彩虹橋全部發光了！現在只剩最後一道「星願記憶大門」，只要把我們大家的 3D 夥伴卡片配對成功，派對煙火就會盛大展開！',
            en: 'The Rainbow Bridge is glowing! One last step: match our 3D hero & fairy cards on the Memory Gate to start the grand celebration!'
          }
        },
        {
          type: 'minigame', scene: 'bridge', guide: 'princess', game: 'memory', count: 1,
          tag: { zh: '✨ 壓軸任務：3D 夥伴記憶翻牌', en: '✨ Final Quest: 3D Friends Memory Match' }
        },
        {
          type: 'dialogue', scene: 'bridge', speaker: 'princess', mood: '👑',
          text: {
            zh: '四顆星願水晶全部合而為一了！天燈飄上星空，煙火綻放——你是最勇敢、最聰明又最有愛心的星願大隊長！',
            en: 'All four Starwish Crystals united! Sky lanterns and fireworks fill the night—you are the bravest, smartest, kindest Starwish Captain!'
          }
        },
        {
          type: 'dialogue', scene: 'bridge', speaker: 'spidey', mood: '🎉',
          text: {
            zh: '公主、愛心萌可、蜘蛛小隊全體向你致敬！我們還送你超多閃亮貼紙，快去貼紙冊佈置屬於你的 3D 夢幻世界吧！',
            en: 'The Princess, Heart Fairy, and Team Spidey all cheer for you! Go decorate your own 3D dream scene in the Sticker Album!'
          }
        }
      ]
    }
  },

  /* ---------------- EDUCATIONAL QUESTION BANKS ---------------- */
  selQuestions: [
    {
      spriteName: { zh: '哭哭萌可', en: 'Teary Fairy' }, face: '😢',
      prompt: { zh: '小精靈辛辛苦苦蓋好的積木城堡不小心倒了，眼眶紅紅的。他現在的心情是什麼？', en: 'The little fairy’s tall block castle tumbled down and tears are falling. How does he feel?' },
      options: [
        { emoji: '😢', text: { zh: '難過 (Sad)', en: 'Sad (難過)' }, correct: true },
        { emoji: '😆', text: { zh: '哈哈大笑 (Laughing)', en: 'Laughing (大笑)' }, correct: false },
        { emoji: '😴', text: { zh: '愛睏想睡 (Sleepy)', en: 'Sleepy (想睡)' }, correct: false }
      ],
      praise: { zh: '答對了！我們可以輕輕抱抱他，說：「沒關係，我陪你一起再蓋一座更棒的！」', en: 'Spot on! We can give a gentle hug and build an even cooler castle together!' }
    },
    {
      spriteName: { zh: '愛心萌可', en: 'Hearty Fairy' }, face: '🥰',
      prompt: { zh: '在公園裡，你和小夥伴都想玩同一個盪鞦韆，可是只有一個位子，怎麼做最棒呢？', en: 'Both you and your friend want to ride the only swing at the park. What is the kindest thing to do?' },
      options: [
        { emoji: '🤝', text: { zh: '一起數到 20，輪流玩盪鞦韆！', en: 'Count to 20 and take turns on the swing!' }, correct: true },
        { emoji: '😤', text: { zh: '把好朋友推開，自己一直坐著', en: 'Push your friend away and keep it' }, correct: false },
        { emoji: '🏃', text: { zh: '生氣跑走不跟任何人說話', en: 'Run away angrily without talking' }, correct: false }
      ],
      praise: { zh: '太棒了！懂得「輪流與分享」的小朋友，大家最喜歡跟你當好朋友！', en: 'Wonderful! Taking turns and sharing makes playtime fun for everyone!' }
    },
    {
      spriteName: { zh: '噗噗生氣萌可', en: 'Puffy Fairy' }, face: '😠',
      prompt: { zh: '生氣萌可因為畫畫不小心畫歪了，氣得臉都鼓起來了！怎麼幫他冷靜下來呢？', en: 'Puffy Fairy accidentally drew outside the lines and feels angry! How can he calm down?' },
      options: [
        { emoji: '🌬️', text: { zh: '像吹泡泡一樣，深呼吸三次再慢慢試！', en: 'Take 3 slow deep breaths like blowing magic bubbles!' }, correct: true },
        { emoji: '🖍️', text: { zh: '把全部的蠟筆都丟到地上', en: 'Throw all the crayons onto the floor' }, correct: false },
        { emoji: '📢', text: { zh: '對旁邊的小精靈大聲亂叫', en: 'Shout loudly at the other fairies' }, correct: false }
      ],
      praise: { zh: '好聰明！深呼吸就像魔法泡泡，能把生氣的小火苗輕輕吹走喔！', en: 'So wise! Deep breaths work like magic bubbles to calm an angry heart!' }
    },
    {
      spriteName: { zh: '害羞萌可', en: 'Shy Fairy' }, face: '😳',
      prompt: { zh: '花園來了好多新朋友，害羞萌可躲在花朵後面、臉紅紅的不敢打招呼。他是什麼心情？', en: 'New friends visited the garden and this fairy is blushing behind a flower. How does she feel?' },
      options: [
        { emoji: '😳', text: { zh: '害羞緊張 (Shy)', en: 'Shy (害羞)' }, correct: true },
        { emoji: '😡', text: { zh: '非常生氣 (Angry)', en: 'Angry (生氣)' }, correct: false },
        { emoji: '🤩', text: { zh: '肚子很餓 (Hungry)', en: 'Hungry (肚子餓)' }, correct: false }
      ],
      praise: { zh: '你觀察得好仔細！微笑招招手就能讓害羞的小精靈安心加入大家喔！', en: 'Great observation! A warm smile and friendly wave helps shy friends feel welcome!' }
    },
    {
      spriteName: { zh: '閃亮萌可', en: 'Sparkle Fairy' }, face: '🤗',
      prompt: { zh: '你在走廊跑太快不小心撞到同學，讓書本掉滿地。這時候應該怎麼做？', en: 'You accidentally bumped into a classmate and dropped their books. What should you do?' },
      options: [
        { emoji: '🙏', text: { zh: '馬上說「對不起，你還好嗎？」並幫忙撿書', en: 'Say "Sorry! Are you okay?" and help pick up the books' }, correct: true },
        { emoji: '🙈', text: { zh: '假裝沒看到，趕快跑走', en: 'Pretend you didn’t see and run away' }, correct: false },
        { emoji: '😝', text: { zh: '笑說誰叫他站在那裡', en: 'Laugh and blame them' }, correct: false }
      ],
      praise: { zh: '勇敢說對不起、主動幫忙撿書，這就是最有愛心的小小英雄！', en: 'Saying sorry and helping out shows true courage and kindness!' }
    },
    {
      spriteName: { zh: '勇氣萌可', en: 'Brave Fairy' }, face: '😨',
      prompt: { zh: '晚上打雷轟隆隆，小精靈覺得黑黑的房間有點可怕。哪個方法最能幫他變勇敢？', en: 'Thunder booms outside and the dark room feels scary. What helps the fairy feel brave?' },
      options: [
        { emoji: '🌟', text: { zh: '開一盞小夜燈，抱著安撫玩偶說「我好安全！」', en: 'Turn on a cozy nightlight, hug a plushie, and say "I am safe!"' }, correct: true },
        { emoji: '👻', text: { zh: '一直講更可怕的鬼故事嚇自己', en: 'Tell even scarier stories' }, correct: false },
        { emoji: '🚫', text: { zh: '不敢告訴爸爸媽媽自己的害怕', en: 'Hide your feelings from Mom and Dad' }, correct: false }
      ],
      praise: { zh: '沒錯！說出害怕並找讓自己安心的方法，就是超勇敢的表現！', en: 'Yes! Sharing your feelings and finding comfort is super brave!' }
    },
    {
      spriteName: { zh: '禮貌萌可', en: 'Polite Fairy' }, face: '😊',
      prompt: { zh: '你想借好朋友的彩色筆來畫彩虹，怎麼說最有禮貌呢？', en: 'You want to borrow your friend’s sparkly marker to draw a rainbow. How should you ask?' },
      options: [
        { emoji: '💬', text: { zh: '「請問可以借我畫一下彩虹嗎？謝謝你！」', en: '"May I please borrow this to draw a rainbow? Thank you!"' }, correct: true },
        { emoji: '🖐️', text: { zh: '不問一聲就直接搶過來', en: 'Grab it without asking' }, correct: false },
        { emoji: '😠', text: { zh: '大喊「快點給我！」', en: 'Shout "Give it to me!"' }, correct: false }
      ],
      praise: { zh: '「請」和「謝謝」是最棒的魔法咒語，會讓愛心盒閃閃發光喔！', en: '"Please" and "Thank you" are the strongest kindness magic words!' }
    }
  ],

  englishWords: [
    { word: 'APPLE', zh: '蘋果', emoji: '🍎', missIdx: 0 }, { word: 'STAR', zh: '星星', emoji: '⭐', missIdx: 2 },
    { word: 'CASTLE', zh: '城堡', emoji: '🏰', missIdx: 0 }, { word: 'RAINBOW', zh: '彩虹', emoji: '🌈', missIdx: 0 },
    { word: 'SPIDER', zh: '蜘蛛', emoji: '🕷️', missIdx: 0 }, { word: 'HEART', zh: '愛心', emoji: '💖', missIdx: 0 },
    { word: 'CROWN', zh: '皇冠', emoji: '👑', missIdx: 2 }, { word: 'BOOK', zh: '書本', emoji: '📖', missIdx: 0 },
    { word: 'CAT', zh: '貓咪', emoji: '🐱', missIdx: 1 }, { word: 'DOG', zh: '小狗', emoji: '🐶', missIdx: 1 },
    { word: 'SUN', zh: '太陽', emoji: '☀️', missIdx: 1 }, { word: 'MOON', zh: '月亮', emoji: '🌙', missIdx: 0 },
    { word: 'CAKE', zh: '蛋糕', emoji: '🎂', missIdx: 1 }, { word: 'FLOWER', zh: '花朵', emoji: '🌸', missIdx: 0 },
    { word: 'ROCKET', zh: '火箭', emoji: '🚀', missIdx: 0 }, { word: 'FISH', zh: '小魚', emoji: '🐠', missIdx: 0 },
    { word: 'BIRD', zh: '小鳥', emoji: '🐦', missIdx: 0 }, { word: 'TREE', zh: '大樹', emoji: '🌳', missIdx: 0 },
    { word: 'HAPPY', zh: '開心', emoji: '😊', missIdx: 1 }, { word: 'ICE', zh: '冰雪', emoji: '❄️', missIdx: 0 }
  ],

  memoryDeck: [
    { id: 'princess', img: 'assets/char-princess.jpg', zh: '艾琳公主', en: 'Princess Elin' },
    { id: 'hearty',   img: 'assets/char-hearty.jpg',   zh: '愛心萌可', en: 'Hearty' },
    { id: 'spidey',   img: 'assets/char-spidey.jpg',   zh: '小蜘蛛',   en: 'Spidey' },
    { id: 'ghost',    img: 'assets/char-ghost.jpg',    zh: '幽靈蜘蛛', en: 'Ghost-Spider' },
    { id: 'spin',     img: 'assets/char-spin.jpg',     zh: '邁爾斯',   en: 'Spin' },
    { id: 'crystal',  emoji: '💎', zh: '星願水晶', en: 'Star Crystal' },
    { id: 'rainbow',  emoji: '🌈', zh: '彩虹橋',   en: 'Rainbow' },
    { id: 'crown',    emoji: '👑', zh: '魔法皇冠', en: 'Crown' }
  ],

  stickers: [
    { id: 's1',  world: 'princess',   img: 'assets/char-princess.jpg', zh: '艾琳公主',   en: 'Princess Elin' },
    { id: 's2',  world: 'princess',   emoji: '👑', zh: '閃亮星皇冠', en: 'Star Tiara' },
    { id: 's3',  world: 'princess',   emoji: '💎', zh: '冰雪水晶',   en: 'Ice Crystal' },
    { id: 's4',  world: 'princess',   emoji: '❄️', zh: '魔法雪花',   en: 'Snowflake' },
    { id: 's5',  world: 'teenieping', img: 'assets/char-hearty.jpg',   zh: '愛心萌可',   en: 'Hearty Fairy' },
    { id: 's6',  world: 'teenieping', emoji: '💖', zh: '粉紅愛心鑽', en: 'Heart Jewel' },
    { id: 's7',  world: 'teenieping', emoji: '🌸', zh: '微笑花精靈', en: 'Blossom' },
    { id: 's8',  world: 'teenieping', emoji: '🧁', zh: '甜甜魔法杯', en: 'Cupcake' },
    { id: 's9',  world: 'spidey',     img: 'assets/char-spidey.jpg',   zh: '小蜘蛛彼得', en: 'Spidey' },
    { id: 's10', world: 'spidey',     img: 'assets/char-ghost.jpg',    zh: '幽靈蜘蛛關', en: 'Ghost-Spider' },
    { id: 's11', world: 'spidey',     img: 'assets/char-spin.jpg',     zh: '電光邁爾斯', en: 'Spin' },
    { id: 's12', world: 'spidey',     emoji: '🕸️', zh: '銀色大蛛網', en: 'Super Web' },
    { id: 's13', world: 'bridge',     emoji: '🦄', zh: '星願獨角獸', en: 'Star Unicorn' },
    { id: 's14', world: 'bridge',     emoji: '🌈', zh: '彩虹魔法橋', en: 'Rainbow Bridge' },
    { id: 's15', world: 'bridge',     emoji: '🎆', zh: '星願大煙火', en: 'Fireworks' },
    { id: 's16', world: 'bridge',     emoji: '🏆', zh: '星願大獎盃', en: 'Starwish Trophy' }
  ]
};
