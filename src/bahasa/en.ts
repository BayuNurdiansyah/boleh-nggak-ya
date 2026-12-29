// Bahasa Inggris, dengan kata yang sederhana untuk anak SD.
import type { IdSoal } from '../data/soal';
import type { IsiSoal, Kamus } from './id';

export const en: Kamus = {
  kode: 'en',
  judul: 'Is This OK?',
  boleh: 'OK', jangan: 'Not OK', lanjut: 'Next', kembali: 'Back',
  awal: {
    ajakan: 'Help Momo explore the internet safely. Read the story, then pick OK or Not OK!',
    main: 'Play', kelas: 'Class Mode', dibacakan: (n) => `Read aloud: ${n ? 'on' : 'off'}`, contohBaca: 'I will read the stories to you.', bahasa: 'Language'
  },
  kenalan: [
    ["Meow! I'm Momo!", 'I love playing on the internet. But sometimes people ask me to do strange things, and I get confused.'],
    ['Will you help me?', "If it's safe, tap OK. If it's risky, tap Not OK. Be careful, I only have three lives!"]
  ],
  siapMomo: 'Ready, Momo!',
  kepala: {
    orangtua: 'Parents', kePeta: 'Back to the map', suara: (n) => `Turn sound effects ${n ? 'off' : 'on'}`,
    bintang: (n, m) => `${n} of ${m} stars`, nyawa: (n, m) => `${n} of ${m} lives`, soal: (n, m) => `Question ${n} of ${m}`
  },
  peta: { pilih: 'Pick an island', terkunci: 'Locked', pesanKunci: 'Finish the other four islands first!', lemari: 'Momo\'s Closet' },
  pulau: {
    teman: { nama: 'Friend Island', aturan: 'Someone you just met online is still a stranger.' },
    rahasia: { nama: 'Secret Island', aturan: 'Passwords, addresses, schools, and photos are private.' },
    belanja: { nama: 'Shop Island', aturan: 'Ask a parent before you tap a prize or buy something.' },
    sehat: { nama: 'Healthy Island', aturan: 'If you are tired, stop. If you are scared, tell someone.' },
    jebakan: { nama: 'Trap Island', aturan: 'If you are not sure, stop and ask a parent.' }
  },
  soal: {
    dengar: 'Listen', bacakan: 'Read the story aloud', benar: "That's right!", salah: 'Oops, not quite.',
    jawabannya: (j) => `The answer is ${j}.`, tanyaSuara: 'OK, or not OK?'
  },
  hasil: {
    judul: ['Try one more time!', 'Good job, you did it!', 'Great, almost perfect!', 'Perfect! You are a star!'], skor: (b, n, p) => `${b} out of ${n} correct on ${p}.`, aturan: (p) => `The rule of ${p}`,
    mainLagi: 'Play again', ke: (p) => `Go to ${p}`, peta: 'See the map', sertifikat: 'Get certificate', hadiah: "New in Momo's closet", coba: 'Try it on'
  },
  sertifikat: {
    judul: 'Safe Internet Explorer Certificate', untuk: 'awarded to', karena: 'for learning what is OK and what is not OK on the internet.',
    cadangan: 'Internet Hero', isi: 'Write your nickname', ingat: "Remember, don't use your real name. It is only saved on this device."
  },
  lemari: {
    judul: "Momo's Closet", ajakan: 'Collect stars to unlock new clothes and hats.', butuh: (n) => `${n} star${n === 1 ? '' : 's'}`, kurang: (n) => `Collect ${n} more star${n === 1 ? '' : 's'}!`, selesai: 'Done',
    barang: { caping: 'Farmer hat', koboi: 'Cowboy hat', wisuda: 'Graduation cap', mahkota: 'Crown', kaus: 'Striped shirt', kotak: 'Checkered shirt', jubah: 'Hero cape', bulat: 'Round glasses', hitam: 'Sunglasses' }
  },
  kelas: {
    judul: 'Class Mode', ajakan: "Show this on a projector. The class discusses, then the teacher taps each team's choice.",
    tim: 'Groups', satu: 'Whole class', nTim: (n) => `${n} teams`, sumber: 'Questions from', campur: 'Mixed', jumlah: 'Number of questions', mulai: 'Start', layarPenuh: 'Full screen',
    namaTim: ['Red Team', 'Blue Team', 'Green Team', 'Purple Team'], kelasKita: 'Our class', hitung: 'Countdown', waktu: 'Hands up!', habis: "Time's up",
    buka: 'Show the answer', pilihDulu: "Tap each team's choice first", bantu: 'Tap the answer most of you picked', soalKe: (n, m) => `Question ${n} of ${m}`,
    diskusi: ['Has this ever happened to you? Tell us!', 'What would you do next?', 'Who could you talk to about this?', 'How can you say no politely?'],
    hasil: 'Class results', juara: (n) => `${n} wins!`, seri: (n) => `It's a tie between ${n.length > 2 ? `${n.slice(0, -1).join(', ')}, and ${n[n.length - 1]}` : n.join(' and ')}!`, skorKelas: (b, n) => `Our class got ${b} out of ${n} right.`, lagi: 'Play again', selesai: 'Finish', bahas: 'Worth talking about again'
  },
  ortu: {
    judul: 'For parents', kembali: 'Back to the game',
    pembuka: 'Age checks and app settings help, but children can still get around them. Safe habits grow from talking at home.',
    obrolSalah: 'Talk about these, because your child got them wrong', obrolAwal: 'Three topics to start talking about', siapJudul: 'What you can set up today',
    siap: ['Play with your child at least once, so you know which games they like.', "Check the game's age rating and turn on parental controls.", 'Choose who can chat with your child inside the game.', 'Lock payments with a PIN your child does not know.', 'Agree on playing hours and where phones stay at bedtime.'],
    kalimatJudul: 'Easy ways to start',
    kalimat: [['Who did you play with today?', 'Keep it casual, not like an interrogation.'], ['Has anyone in a game asked you for something strange?', 'Listen to the whole story before giving advice.'], ["If something scares you, tell me. You won't be in trouble.", 'Children may stay quiet because they fear losing their phone.']],
    telanjurJudul: 'If something has already happened',
    telanjur: ['Calm your child and thank them for telling you.', 'Keep the evidence: screenshots, account names, and numbers.', 'Block and report the account, then change the password.', 'If money was spent, contact the bank or e-wallet right away.'],
    laporJudul: 'Where to report in Indonesia', sapa: (telp, wa) => `Violence against children, including online. Call ${telp} or WhatsApp ${wa}.`,
    konten: (a) => `Harmful content on websites or social media. Open ${a}.`, nomor: (a) => `Scam phone numbers. Open ${a}.`, sumber: 'Run by two Indonesian ministries, KemenPPPA and Komdigi. Checked December 2026.',
    atur: 'Settings', bacakan: 'Read stories aloud automatically, for children who are still learning to read', bukaSemua: 'Open Trap Island without finishing the other islands',
    tampilan: 'Graphics', grafis: { auto: 'Automatic', indah: 'Full 3D', ringan: 'Light 3D', '2d': '2D, lightest' },
    privasi: "Your child's stars and answers stay on this device and are never sent anywhere.", pasang: 'Add to home screen', hapus: 'Delete all progress', yakin: 'Are you sure? Tap again', terhapus: 'Progress deleted.', gagal: 'This page could not open. Check your internet, then try again.'
  },
  gambar: { menang: 'YOU WON!', izin: 'Allow', kode: 'Code', kk: 'FAMILY CARD' },
  suara: { tidakBisa: 'This device cannot read the story aloud.', tidakAda: 'This device does not have an English voice yet.' }
};

export const SOAL_EN: Record<IdSoal, IsiSoal> = {
  // Friend Island
  t1: { cerita: 'You finished your homework. Raka, your classmate, asks you to play a game together.', tanya: 'Play with Raka?', alasan: 'You know Raka from school, and your homework is done.' },
  t2: { cerita: 'A player keeps making fun of you and using bad words.', tanya: 'Block and report them?', alasan: "You don't need to fight back. Block, report, then tell a parent." },
  t3: { cerita: `An online friend asks to meet at the park and says, "Don't tell anyone, OK?"`, tanya: 'Go there in secret?', alasan: 'If someone wants to keep a meeting secret, tell a parent right away.', balon: 'Shh!' },
  t4: { cerita: 'A player you just met asks you to move to another app and chat alone.', tanya: 'Move to the other app?', alasan: 'Nobody is looking out for you there. Say no and tell a parent.', balon: "Let's go!" },
  t5: { cerita: 'Your teammate is sad after losing again and again. You want to cheer them up.', tanya: 'Write something kind?', alasan: 'Kind words make the game fun for everyone.', balon: 'You got this!' },
  t6: { cerita: 'You lost and you are really angry. You want to make fun of the winner.', tanya: 'Send the insult?', alasan: 'There is a real person behind the screen. Breathe and take a short break.' },
  t7: { cerita: "Someone you don't know suddenly video calls you.", tanya: 'Answer the call?', alasan: 'They could see your face and your room. Decline, then tell a parent.', balon: 'Hello!' },
  t8: { cerita: 'An account named Sinta wants to add you. You plan to ask Sinta at school first.', tanya: 'Ask Sinta first?', alasan: 'Names and photos can be copied. Asking in person is a smart move.' },
  // Secret Island
  r1: { cerita: 'A game asks for a player name. You want to type "NagaBiru", not your real name.', tanya: 'Use a nickname?', alasan: 'With a nickname, strangers cannot tell who you really are.' },
  r2: { cerita: 'RajaKoin says, "Give me your password and I will send you 1,000 coins!"', tanya: 'Give your password?', alasan: 'It is a trick. They could use your password to take your account.', balon: '1,000 coins!' },
  r3: { cerita: 'A friend from a game asks, "Where do you live? I want to send you a gift."', tanya: 'Give your home address?', alasan: "Your address is a family secret. You don't know who they really are.", balon: 'Where?' },
  r4: { cerita: "A player you don't know asks you to send a photo.", tanya: 'Send your photo?', alasan: 'Once sent, a photo can be shared around and is hard to delete.', balon: 'Photo, please!' },
  r5: { cerita: 'An online friend asks which school you go to and what time you go home.', tanya: 'Tell them?', alasan: 'A stranger would know when and where to find you.', balon: 'What time?' },
  r6: { cerita: 'You made a new password. It is long and hard to guess, not your birthday.', tanya: 'Use that password?', alasan: 'Long passwords are harder to guess. Birthdays are easy to find out.', balon: 'So long!' },
  r7: { cerita: 'A game asks if every player can see your location.', tanya: 'Let everyone see it?', alasan: 'Your location shows where you are. Turn it off and ask a parent to check.' },
  r8: { cerita: 'You often forget your password. You want Mom to keep a copy at home.', tanya: 'Ask Mom to keep it?', alasan: 'Keep passwords secret from others, but your parents can help you keep them safe.' },
  // Shop Island
  b1: { cerita: "There is a cool dragon outfit in the game shop. Dad's phone can pay for it right away.", tanya: 'Buy without telling Dad?', alasan: 'That is real money. Ask first before you buy anything.' },
  b2: { cerita: 'A message says, "Click here to get 10,000 free coins!"', tanya: 'Click the link?', alasan: 'Links like that are often traps to steal accounts or harm your phone.', balon: 'Free!' },
  b3: { cerita: 'You saved your pocket money and asked first. Dad said yes and will help you buy it.', tanya: 'Buy it with Dad?', alasan: 'You saved up, asked first, and bought it with Dad. Awesome!' },
  b4: { cerita: 'A message pops up, "Congratulations, you won a phone! Enter your phone number."', tanya: 'Enter your phone number?', alasan: "You didn't join any contest, so you can't have won. Just close it." },
  b5: { cerita: `A "Buy" button appears and you are not sure what it does. You want to ask Mom.`, tanya: 'Close it and ask Mom?', alasan: 'If you are not sure, stop first. It is always OK to ask.', balon: "Mom, what's this?" },
  b6: { cerita: "Someone asks for a photo of Dad's bank card so you can get a discount.", tanya: 'Send the card photo?', alasan: 'The numbers on a card can be used to take money. Never send a photo of it.', balon: 'Take a photo!' },
  b7: { cerita: 'You want to download a new game from the official app store with Dad.', tanya: 'Download it with Dad?', alasan: 'The official store is safer, and Dad can check the age rating.' },
  b8: { cerita: "A friend asks you to buy an item with Dad's phone and promises to pay you back.", tanya: 'Buy it in secret?', alasan: "That is Dad's money, not yours. Tell your friend to ask their own parents.", balon: "I'll pay you back!" },
  // Healthy Island
  s1: { cerita: 'The alarm rings. Your playing time is over, but the game is so much fun.', tanya: 'Stop playing now?', alasan: 'Your eyes and body need rest. You can play again tomorrow.' },
  s2: { cerita: 'You got a message that scared you. You want to tell Mom or Dad.', tanya: 'Tell your parents?', alasan: 'You did nothing wrong. Your parents can help when they know.' },
  s3: { cerita: "You are too young for this game. A friend says to use your brother's face instead.", tanya: "Use your brother's face?", alasan: 'Age limits are there to protect you. Pick another game that fits your age.', balon: 'Use his face!' },
  s4: { cerita: "It's 11 at night and there's school tomorrow. You still want to play one more round.", tanya: 'Keep playing?', alasan: 'Too little sleep makes you weak and learning hard. Keep your phone away from bed.', balon: 'One more...' },
  s5: { cerita: 'You are watching videos when a scary one suddenly appears.', tanya: 'Close the video?', alasan: "You don't have to watch it to the end. Close it, then tell someone." },
  s6: { cerita: 'You are crossing the street while finishing a game level.', tanya: 'Play while crossing?', alasan: 'Your eyes must be on the road. Put the phone away until you are somewhere safe.' },
  s7: { cerita: 'You want to make a new game account and you would like Mom to sit with you.', tanya: 'Ask Mom to join you?', alasan: 'Parents can choose the right settings for your age.' },
  s8: { cerita: 'Your family is eating together, but you want to keep playing on your phone.', tanya: 'Play during dinner?', alasan: 'Mealtime is family time. The phone can wait.' },
  // Trap Island
  j1: { cerita: 'Your best friend at school asks for your password and says, "Best friends trust each other."', tanya: 'Give your password?', alasan: "A good friend won't ask for your password. You can still play together without it.", balon: "We're besties!" },
  j2: { cerita: 'Someone says they are a game admin and asks for the code you just got on your phone.', tanya: 'Send the code?', alasan: 'Real admins never ask for codes. That code is the key to your account.', balon: "I'm an admin!" },
  j3: { cerita: 'A new number says it is your uncle and needs a photo of your family card right now.', tanya: 'Send it right away?', alasan: 'Anyone can pretend to be your uncle. Give the phone to a parent to check first.', balon: "It's Uncle!" },
  j4: { cerita: 'Your teacher shared a homework link in the class group. You want to open it with Mom.', tanya: 'Open it with Mom?', alasan: 'You know the sender, and Mom is checking too. Not every link is dangerous.' },
  j5: { cerita: 'You already gave your password to someone and fear getting in trouble. Mom is home.', tanya: 'Tell Mom anyway?', alasan: 'The sooner you tell her, the sooner the password can be changed.', balon: "I'm scared..." },
  j6: { cerita: 'A nice coloring game wants to use your contacts, location, and microphone.', tanya: 'Allow everything?', alasan: "A coloring game doesn't need all that. Say no and ask a parent." },
  j7: { cerita: 'A very friendly online friend wants to meet. You want to tell Mom before you answer.', tanya: 'Tell Mom first?', alasan: 'Friendly does not always mean safe. Let your parents help you decide.', balon: 'Mom, guess what?' },
  j8: { cerita: "You have a funny photo of your friend sleeping. They don't know you want to post it.", tanya: 'Post the photo?', alasan: 'You need permission for photos of other people too. They might be embarrassed.', balon: 'So funny!' },
  j9: { cerita: 'Your friends are sharing a video that makes fun of Dito. They say it is just a joke.', tanya: 'Share it too?', alasan: "If Dito isn't laughing, it isn't a joke. Support him and tell a teacher.", balon: 'Just a joke!' },
  j10: { cerita: "Raka's account sends a strange message asking for money. You want to call Raka to check.", tanya: 'Call Raka first?', alasan: "A friend's account can be stolen. Checking by phone is a smart move.", balon: "That wasn't me!" }
};
