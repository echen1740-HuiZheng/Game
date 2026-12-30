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
     MULTI-CHARACTER FACE-TO-FACE STORY EPISODES
     Every dialogue beat defines:
       - cast: array of 2 or 3 character IDs standing on stage together!
       - speaker: which character on stage is talking
       - emotes: per-character live reaction emotes { princess: '😲', hearty: '💖' }
       - action: choreographed character-to-character animation:
           'wave' | 'gasp' | 'send_magic' | 'send_heart' | 'web_pass' | 'highfive' | 'team_cheer'
     ========================================================= */
  chapters: {
    prologue: {
      id: 'prologue',
      nextChapter: 'princess',
      icon: '🌳',
      title: { zh: '序幕：星願樹的奇蹟', en: 'Prologue: The Starwish Tree' },
      steps: [
        {
          type: 'dialogue', scene: 'prologue',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'princess',
          emotes: { princess: '👋', hearty: '😊', spidey: '✨' }, action: 'wave',
          text: {
            zh: '哈囉哈蒂、小蜘蛛彼得！今晚太陽下山後，我們要在星願樹下辦大派對，你們都準備好了嗎？',
            en: 'Hi Hearty! Hi Spidey! Tonight is our big party under the Starwish Tree—are you both ready?'
          }
        },
        {
          type: 'dialogue', scene: 'prologue',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'hearty',
          emotes: { princess: '😲', hearty: '😱', spidey: '❗' }, action: 'gasp',
          text: {
            zh: '啾啾～艾琳公主快看天空！一陣調皮的魔法旋風把四顆「星願水晶」全都吹到不同世界裡去了！',
            en: 'Choo-choo! Princess Elin, look up! A sneaky magic breeze just blew all four Starwish Crystals away!'
          }
        },
        {
          type: 'dialogue', scene: 'prologue',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'spidey',
          emotes: { princess: '🌟', hearty: '💖', spidey: '🕸️' }, action: 'web_pass',
          text: {
            zh: '別擔心艾琳公主！我的蜘蛛感應追蹤到水晶的方向了！只要加上螢幕前的小小星願隊長，我們一定能全部找回來！',
            en: 'Don’t worry, Princess! My Spider-Sense tracked them down! With our Starwish Captain here, we’ll rescue them all!'
          }
        },
        {
          type: 'dialogue', scene: 'prologue',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'hearty',
          emotes: { princess: '🙌', hearty: '🥳', spidey: '🙌' }, action: 'highfive',
          text: {
            zh: '太棒了！那我們先擊掌打氣，一起出發去艾琳公主的冰雪玫瑰城堡吧！小隊長準備好了嗎？',
            en: 'Yay! High five, team! Let’s head to Princess Elin’s Ice & Rose Castle first! Ready, Captain?'
          },
          choices: [
            { zh: '🙌 擊掌出發！先救冰雪水晶！', en: '🙌 High five! Let’s rescue the Ice Crystal!' },
            { zh: '✨ 我準備好了！公主我們來幫你！', en: '✨ I’m ready! Let’s help Princess Elin!' }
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
          type: 'dialogue', scene: 'princess',
          cast: ['princess', 'hearty'], speaker: 'princess',
          emotes: { princess: '😟', hearty: '❓' }, action: 'wave',
          text: {
            zh: '哈蒂你看，我的冰雪水晶燈暗掉了……旋風把上面的魔法數字寶石吹得到處都是，茶會怎麼辦呢？',
            en: 'Look, Hearty—my crystal chandelier went dim! The wind scattered all the magic number gems!'
          }
        },
        {
          type: 'dialogue', scene: 'princess',
          cast: ['princess', 'hearty'], speaker: 'hearty',
          emotes: { princess: '🥰', hearty: '💖' }, action: 'send_heart',
          text: {
            zh: '啾啾～送你一顆勇氣愛心！艾琳公主別擔心，我請最聰明的小隊長幫忙數寶石，水晶燈一定會亮起來的！',
            en: 'Choo-choo! Sending you a courage heart! Don’t worry, Princess—our Captain can count the gems with us!'
          }
        },
        {
          type: 'minigame', scene: 'princess', guide: 'princess', game: 'math', variant: 'basic', count: 2,
          tag: { zh: '💎 段落任務 1：幫公主數寶石點亮水晶燈', en: '💎 Story Quest 1: Count Gems for the Chandelier' }
        },
        {
          type: 'dialogue', scene: 'princess',
          cast: ['princess', 'hearty'], speaker: 'princess',
          emotes: { princess: '✨', hearty: '🤩' }, action: 'send_magic',
          text: {
            zh: '哇啊！哈蒂快看！我揮動魔杖，第一層水晶燈真的閃閃發亮了！現在只剩最後一顆大水晶被魔法鎖住囉！',
            en: 'Whoa, Hearty look! When I wave my wand, the first crystal tier sparkles! Just one more magic lock to open!'
          }
        },
        {
          type: 'dialogue', scene: 'princess',
          cast: ['princess', 'hearty'], speaker: 'hearty',
          emotes: { princess: '💪', hearty: '🌟' }, action: 'wave',
          text: {
            zh: '太厲害了！艾琳公主，我們再跟小隊長合力解開這兩道數字挑戰，把「冰雪星願水晶」救出來吧！',
            en: 'Amazing! Let’s team up with our Captain for two more number puzzles to free the Ice Starwish Crystal!'
          }
        },
        {
          type: 'minigame', scene: 'princess', guide: 'princess', game: 'math', variant: 'advanced', count: 2,
          tag: { zh: '👑 段落任務 2：解鎖冰雪星願水晶', en: '👑 Story Quest 2: Unlock the Ice Crystal' }
        },
        {
          type: 'dialogue', scene: 'princess',
          cast: ['princess', 'hearty'], speaker: 'princess',
          emotes: { princess: '💎', hearty: '🙌' }, action: 'highfive',
          text: {
            zh: '耶！擊掌慶祝！第一顆「💎 冰雪星願水晶」回來了！哈蒂，接下來我們快飛去你的愛心花語花園吧！',
            en: 'Yay, high five! The Ice Starwish Crystal is ours! Hearty, next stop is your Heart Blossom Garden!'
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
          type: 'dialogue', scene: 'teenieping',
          cast: ['hearty', 'ghost'], speaker: 'hearty',
          emotes: { hearty: '😢', ghost: '😲' }, action: 'gasp',
          text: {
            zh: '幽靈蜘蛛關，太好了你飛來幫忙了！黃金愛心盒被吹開，哭哭萌可和生氣萌可全都躲起來了，啾啾！',
            en: 'Ghost-Spider, I’m so glad you’re here! The golden Heart Box opened and the fairies are hiding everywhere!'
          }
        },
        {
          type: 'dialogue', scene: 'teenieping',
          cast: ['hearty', 'ghost'], speaker: 'ghost',
          emotes: { hearty: '😮', ghost: '🕸️' }, action: 'web_pass',
          text: {
            zh: '哈蒂別急！我用蛛絲感應掃描花園——找到了！花叢後面有小精靈在掉眼淚，可是硬抓他會更害怕，怎麼辦？',
            en: 'Stay calm, Hearty! My Spider-Sense found them behind the roses—but we shouldn’t startle them. What should we do?'
          }
        },
        {
          type: 'dialogue', scene: 'teenieping',
          cast: ['hearty', 'ghost'], speaker: 'hearty',
          emotes: { hearty: '💖', ghost: '💡' }, action: 'send_heart',
          text: {
            zh: '沒錯關！我們要用愛心魔法，先聽懂小精靈的心情，再用最溫柔善良的話安慰他！小隊長，一起幫忙吧！',
            en: 'You’re right, Gwen! Let’s use kindness magic—understand their feelings and comfort them gently with our Captain!'
          }
        },
        {
          type: 'minigame', scene: 'teenieping', guide: 'hearty', game: 'sel', count: 2,
          tag: { zh: '💖 段落任務 1：聽懂小精靈的心情', en: '💖 Story Quest 1: Understand Feelings' }
        },
        {
          type: 'dialogue', scene: 'teenieping',
          cast: ['hearty', 'ghost'], speaker: 'ghost',
          emotes: { hearty: '🥰', ghost: '🤩' }, action: 'send_magic',
          text: {
            zh: '哇！哈蒂你看，剛剛那個小精靈擦乾眼淚笑了，黃金愛心盒還飛出粉紅星星！我們再去陪噴水池旁害羞的小夥伴吧！',
            en: 'Whoa Hearty, look! That fairy is smiling now and pink stars are glowing! Let’s help the shy ones by the fountain!'
          }
        },
        {
          type: 'minigame', scene: 'teenieping', guide: 'hearty', game: 'sel', count: 2,
          tag: { zh: '🌸 段落任務 2：分享溫暖與勇氣', en: '🌸 Story Quest 2: Share Kindness & Courage' }
        },
        {
          type: 'dialogue', scene: 'teenieping',
          cast: ['hearty', 'ghost'], speaker: 'hearty',
          emotes: { hearty: '🙌', ghost: '💖' }, action: 'highfive',
          text: {
            zh: '啾啾～我們成功了關！第二顆「💖 愛心情緒水晶」亮起來囉！呀，你的蛛絲對講機響了，是彼得打來的嗎？',
            en: 'Choo-choo, we did it Gwen! The Heart Crystal is glowing! Ooh, your Web-Comms are ringing—is that Spidey?'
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
          type: 'dialogue', scene: 'spidey',
          cast: ['spidey', 'ghost', 'spin'], speaker: 'spidey',
          emotes: { spidey: '❗', ghost: '😲', spin: '⚡' }, action: 'gasp',
          text: {
            zh: '關、邁爾斯，太好了你們趕到了！淘氣小機器人把公園裡裝著英文單字的黃金寶箱全都吊上天空啦！',
            en: 'Ghost-Spider, Spin—glad you’re here! A silly robot lifted all the golden English word chests into the sky!'
          }
        },
        {
          type: 'dialogue', scene: 'spidey',
          cast: ['spidey', 'ghost', 'spin'], speaker: 'spin',
          emotes: { spidey: '😎', ghost: '✨', spin: '⚡' }, action: 'web_pass',
          text: {
            zh: '看我的電光蛛絲！不過彼得，這些寶箱都有英文語音鎖，我們要靠小隊長聽清楚英文單字再一起射蛛絲！',
            en: 'Electro-webs ready! Spidey, these chests have English voice locks—our Captain needs to listen closely before we shoot!'
          }
        },
        {
          type: 'dialogue', scene: 'spidey',
          cast: ['spidey', 'ghost', 'spin'], speaker: 'ghost',
          emotes: { spidey: '🙌', ghost: '🕸️', spin: '🙌' }, action: 'highfive',
          text: {
            zh: '蜘蛛小隊加上星願小隊長，天下無敵！大家準備好對準黃金寶箱——Go Webs Go！',
            en: 'Team Spidey plus our Starwish Captain is unstoppable! Aim for the golden word chests—Go Webs Go!'
          }
        },
        {
          type: 'minigame', scene: 'spidey', guide: 'spidey', game: 'spidey', variant: 'listen', count: 2,
          tag: { zh: '🕸️ 段落任務 1：聽英文發射蛛絲抓寶箱', en: '🕸️ Story Quest 1: Web-Shoot Listening' }
        },
        {
          type: 'dialogue', scene: 'spidey',
          cast: ['spidey', 'ghost', 'spin'], speaker: 'spin',
          emotes: { spidey: '🤩', ghost: '👏', spin: '⚡' }, action: 'web_pass',
          text: {
            zh: '哇喔！彼得你看，兩隻寶箱都穩穩拉回來了！最後兩個密碼寶箱少了一個英文字母，我們跟關一起幫小隊長拼字吧！',
            en: 'Whoa Spidey, awesome catch! The last two chests are missing one letter—let’s help our Captain spell them!'
          }
        },
        {
          type: 'minigame', scene: 'spidey', guide: 'ghost', game: 'spidey', variant: 'spell', count: 2,
          tag: { zh: '⚡ 段落任務 2：蛛絲英文拼字解鎖', en: '⚡ Story Quest 2: Web Letter Spelling' }
        },
        {
          type: 'dialogue', scene: 'spidey',
          cast: ['spidey', 'ghost', 'spin'], speaker: 'spidey',
          emotes: { spidey: '🏆', ghost: '🎉', spin: '⚡' }, action: 'team_cheer',
          text: {
            zh: '耶！蜘蛛小隊大勝利！「🕸️ 蛛絲英文水晶」到手！艾琳公主跟哈蒂正在彩虹橋等我們，全速擺盪出發！',
            en: 'Woohoo, Team Spidey wins! The Web Crystal is ours! Princess Elin and Hearty are waiting at the Rainbow Bridge!'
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
          type: 'dialogue', scene: 'bridge',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'princess',
          emotes: { princess: '🎆', hearty: '🥰', spidey: '😄' }, action: 'wave',
          text: {
            zh: '彼得、哈蒂，我們終於在雲端上大集合了！快看彩虹水晶橋的盡頭，星願派對城堡已經點亮天燈囉！',
            en: 'Spidey, Hearty—we’re all united above the clouds! Look at the glowing lanterns at the Starwish Castle!'
          }
        },
        {
          type: 'dialogue', scene: 'bridge',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'hearty',
          emotes: { princess: '😮', hearty: '🌈', spidey: '💡' }, action: 'send_heart',
          text: {
            zh: '啾啾～可是彩虹橋上有三塊發光魔法磚不見了！艾琳公主、彼得，我們跟小隊長一起找出規律，把彩虹橋補好吧！',
            en: 'Choo-choo! Three glowing rainbow tiles are missing! Let’s spot the secret pattern with our Captain to rebuild the bridge!'
          }
        },
        {
          type: 'minigame', scene: 'bridge', guide: 'hearty', game: 'pattern', count: 3,
          tag: { zh: '🌈 段落任務 1：找出規律修復彩虹橋', en: '🌈 Story Quest 1: Pattern Bridge Builder' }
        },
        {
          type: 'dialogue', scene: 'bridge',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'spidey',
          emotes: { princess: '✨', hearty: '🌟', spidey: '🕸️' }, action: 'send_magic',
          text: {
            zh: '整座彩虹橋都亮起來啦！公主，前方就是最後一道「夥伴記憶大門」，只要把大家的 3D 卡片配對成功就能開門！',
            en: 'The whole Rainbow Bridge is glowing! Princess, one last Memory Gate ahead—match our 3D friend cards to open it!'
          }
        },
        {
          type: 'minigame', scene: 'bridge', guide: 'princess', game: 'memory', count: 1,
          tag: { zh: '✨ 壓軸任務：3D 夥伴記憶翻牌', en: '✨ Final Quest: 3D Friends Memory Match' }
        },
        {
          type: 'dialogue', scene: 'bridge',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'princess',
          emotes: { princess: '👑', hearty: '💖', spidey: '🎉' }, action: 'highfive',
          text: {
            zh: '四顆星願水晶合而為一了！哈蒂、彼得，你看滿天的金色煙火！謝謝你，最棒的小小星願大隊長！',
            en: 'All four Starwish Crystals are united! Hearty, Spidey—look at the golden fireworks! Thank you, Starwish Captain!'
          }
        },
        {
          type: 'dialogue', scene: 'bridge',
          cast: ['princess', 'hearty', 'spidey'], speaker: 'hearty',
          emotes: { princess: '🎆', hearty: '🥳', spidey: '🏆' }, action: 'team_cheer',
          text: {
            zh: '啾啾～派對開始囉！公主、愛心萌可和蜘蛛小隊一起為你拍拍手，快去貼紙冊佈置屬於你的 3D 夢幻城堡吧！',
            en: 'Choo-choo, party time! The Princess, Hearty, and Team Spidey all cheer for you! Go play in the 3D Sticker Album!'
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
