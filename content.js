// EVERYTHING YOU NEED TO CHANGE IS IN THIS FILE.

// 1. MESSAGES: one per line, as   Name: message
//    A person can appear more than once. Aim for 30 lines in total.
//    Put *stars* around the words that should glow.
//    To add a voice note, end the line with   | voices/mum.mp3
window.MESSAGES = String.raw`
Hubby: Her Heart 💖
I love how beautiful her heart is. The way she loves, cares, and makes the people around her feel special is something I cherish deeply. *Her kindness isn’t loud or forced—it’s just naturally who she is.* She brings warmth into every room she walks into ☀️, and the world is genuinely better because she’s in it. 🌍✨

Hubby: Her Smile 😊
Her smile brightens my day, even when things aren’t going perfectly. *Seeing her happy gives me a happiness I can’t explain. 🥰* It’s the kind of smile that instantly eases my mind, reminds me of what truly matters, and makes even the most ordinary moments feel like memories worth keeping. 📸💛

Hubby: Her Strength 💪🏾
I love how strong, determined, and resilient she is. Even when life gets challenging, she continues to push forward, and I admire her for that. She carries herself with so much grace under pressure 👑, never losing sight of her goals or her softness. *Watching her face the world inspires me to be a better man every single day. 🙏🏾❤️*

Hubby: The Way She Loves Me 🥰
I love the way she makes me feel loved, valued, appreciated, and understood. *With her, I feel like I have found someone I can call home. 🏡💞* She sees me completely, my dreams, my flaws, and everything in between and chooses to love me gently and fiercely through it all. She gives me a peace I didn’t even know I was missing. 🕊️✨

Hubby: Because She’s My Person 💍
Beyond everything she does, I love her simply because she’s her. She’s the woman I want to grow with, build with, laugh with, experience life with, and grow old beside. 👩🏾‍❤️‍👨🏾 *She’s my best friend, my safe place, and my favorite part of every single day.* No matter where life takes us, as long as I’m walking beside her, I’m right where I belong. 🫶🏾

Sister-mi Funbi: Ope my dear sis, *knowing you is to love you,* i love you so much for your positive energy and that beautiful smile that just makes everything calm.

Sister-mi Funbi: *Ope I love you because you are real,* always your authentic self, thanks for always being there when i need you , I don’t take it for granted and I pray God will bless all your heart desires 🥰

Daddy: *Caring,* *open hearted* *and passionate*

Super Girl: Opeyemi is such a sweet girl with *the realest vibe*
She’s one of the persons that made *a great impact in my career*

Brother: Thank you for always looking out for me, for remembering me in your prayers, for checking on me, and for showing me love in ways that words sometimes cannot explain. Having someone like you in my corner is *a blessing I will never take for granted.*

Your favorite sister: You are there for everyone, every single time. If love had an address, *it would be yours.*

Your favorite sister: I have watched you give people your time, your support and your whole heart, *and never once count it.*

Your favorite sister: You make supporting people look easy. I know it isn't, and *that is why I respect you so much.*

Your favorite sister: God could have given me anybody to grow up with. *He gave me you, and He did well.*

Your favorite sister: Your heart is so big that there is always space for one more person. *Thank you for always keeping my place.*

Naffy: To know Anne is to feel at home. *A big sister like a friend.* But thank you for coming first coz na one girl mummy and daddy go decide born. We love you❤️

Naffy: You’ve got a big heart sis, it’s like you have time for everybody in your life😂. A blessing to know and be able to write this coz *I be family for life❤️.*

All of us: We have been proud of you since the very beginning, *and we are proud of you today.*

All of us: You take care of people like it is the most natural thing in the world. *We see it, and we thank God for you.*

All of us: We prayed for good people in our lives, *and God gave us you.*

All of us: No matter how old you get, *you will always be our Anne.*

All of us: You have a good heart, *and you never let the world change it.*

All of us: *We love the woman you have become.*

All of us: You never wait for us to ask *before you show up.*

All of us: When we need advice, or just somebody to listen, *you are the one we think of.*

All of us: You want to see other people win, *and you actually help them do it.*

All of us: You keep it real, *and you are still so kind with it.*

All of us: *Being around you brings peace.*

All of us: You never have to pretend with anybody, *and that is why people trust you.*

Brother-in-law: Thank you for bringing *the best thing that ever happened to me,* 7 years ago.
`;

// The photo that appears when a name is revealed:   Name = photos/1.jpg
window.FACES = `
Hubby = photos/7.jpg
Sister-mi Funbi = photos/19.jpg
Daddy = photos/1-clean.jpg
Brother = photos/14.jpg
Your favorite sister = photos/20.jpg
All of us = photos/13.jpg
`;

// How many messages there will be in the end. Until then, samples fill the gap.
window.TOTAL = 30;

// Whose letter comes first, and whose comes last.
window.FIRST = "Naffy";
window.LAST = "Daddy";

// Her husband's last message, shown after she blows out the candles.
window.HUSBAND = { name: "Joshua", photo: "photos/9.jpg", text: String.raw`
And if I had to choose all over again, I’d still choose you. I only wish I had met you sooner, so I could have loved you for longer—and even a lifetime with you won’t feel like enough. ❤️♾️

Happy Birthday My Queen❤️
` };

// 2. PHOTOS: one per line, oldest first, as   photos/1.jpg | caption
//    A line that starts with # is a chapter title:   # Title | small line under it
window.PHOTOS = String.raw`
photos/1-clean.jpg | Where it all began
photos/2.jpg | Home was always full
photos/3.jpg | Held close
photos/4.jpg | Already a big sister
photos/13.jpg | Our brother's naming day
photos/14.jpg | And then we were three
# The throwback years | Selfies, filters and plenty of wahala.
photos/23.jpg | You and our little brother
photos/24.jpg | Selfie queen, even then
photos/25.jpg | The three of us, posing
photos/26.jpg | Who e epp!
photos/27.jpg | No filter was safe
photos/28.jpg | That face. Always that face.
photos/29.jpg | The original Blaq Anne
# And then came Joshua | Somebody finally saw what we have always seen in you.
photos/15.jpg | The day our families became one
photos/5.jpg | Dancing into his life
photos/6.jpg | That look says everything
photos/7.jpg | The smile he gives you
photos/8.jpg | Pretty in pink
# First you said yes in white | And we were right there beside you.
photos/20.jpg | Still you and me
photos/22.jpg | The three of us, all grown up
# Then you said it again, in purple | Of course it was purple.
photos/9.jpg | Hand in hand, for life
photos/10.jpg | The happiest dance
# And every day since | Still choosing each other.
photos/11.jpg | Just the two of you
photos/12.jpg | Home is wherever you both are
# Then you made us all proud | Cap, gown and that beautiful smile.
photos/16.jpg | Your day, with your people
photos/17.jpg | He was so proud. So were we.
photos/18.jpg | Look at you now
photos/21.jpg | Never lose this smile
`;

// 3. SONG: put the audio in this folder and write its name here, and it starts when she opens the envelope.
//    Until that file is there, the official video plays on the page instead.
window.SONG = { file: "Teni_ft_olamide_-_Zion.mp3", id: "w-Bbuvgeb20", title: "Zion by Teni and Olamide" };

// 4. MEMORY LANE SONG: a different song that plays only on memory lane.
//    Until this file is in the folder, the song above simply keeps playing.
window.LANE_SONG = { file: "lane.mp3" };
