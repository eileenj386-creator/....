let playerName = "";
let current = 0;
let score = 0;
let answers = [];

const questions = [
  "هل تشعر أحيانًا أنك تُخفي جزءًا منك… حتى عن نفسك؟",
  "هل سبق وأن تجاهلت شعورًا داخليًا لأنه غير مريح؟",
  "هل تميل إلى مراقبة الآخرين بدل أن تكون واضحًا أمامهم؟",
  "هل تجد صعوبة في فهم سبب تصرفاتك؟",
  "هل تفضّل الصمت حتى عندما يكون الكلام هو الحل؟",
  "هل صورتك أمام الناس تختلف عن حقيقتك؟",
  "هل أقنعت نفسك بشيء لتتجنب حقيقة تعرفها؟",
  "هل تخاف أن يراك أحد كما أنت؟",
  "هل تتظاهر بالقوة بينما تشعر بالعكس؟",
  "هل تجد راحة في العزلة رغم أنها تؤلمك؟",
  "هل تعيد نفس الأخطاء رغم وعيك بها؟",
  "هل تشعر أن أفكارك أثقل مما يجب؟",
  "هل تتجنب بعض الناس لأنهم يرونك بوضوح؟",
  "هل تشك في نواياك حتى عندما تبدو صادقة؟",
  "هل شعرت يومًا أنك غريب حتى وسط أقرب الناس إليك؟"
];

function startGame() {
  const input = document.getElementById("nameInput").value;
  if (!input) return alert("اكتب اسمك");

  playerName = input;
  document.getElementById("startScreen").classList.remove("active");
  document.getElementById("questionScreen").classList.add("active");

  showQuestion();
}

function showQuestion() {
  document.getElementById("questionBox").innerText = questions[current];
  document.getElementById("progress").innerText = `${current + 1} / 15`;
}

function answer(val) {
  answers.push(val);
  if (val) score++;

  current++;

  if (current >= questions.length) {
    showResult();
    return;
  }

  showQuestion();
}

function isRarePattern() {
  let switches = 0;

  for (let i = 1; i < answers.length; i++) {
    if (answers[i] !== answers[i - 1]) switches++;
  }

  return score >= 6 && score <= 10 && switches >= 8;
}

function getResult() {

  if (isRarePattern()) {
    return {
      gem: "اللادرادوريت الأزرق",
      analysis: `أنت شخص حساس جدًا لما لا يُقال.
تفهم الإشارات قبل أن تتحول إلى أحداث.
تعيش بين الواقع والإحساس،
وكأنك ترى ما لا يراه الآخرون.`,
      poem: `ترى ما لا يُقالُ قبلَ أن يُقالا،
وكأنَّ فيكَ ضوءًا لا يُرى زوالا.
تمشي وبينَ قلبِكَ والكونِ حوارٌ،
يفهمُ الصمتَ… ويقرأُ المحالَا.`
    };
  }

  if (score <= 4) {
    return {
      gem: "الأونكس الأسود",
      analysis: `أنت ترى نفسك بوضوح…
لكن المواجهة الكاملة ما تزال مؤجلة.
تتأرجح بين الصدق والهروب،
وتعيش في منطقة وسطى بين الراحة والحقيقة.`,
      poem: `رأيتَ نفسَكَ… لا جهلٌ يُضلّلها،
لكنّ قلبَكَ… عن مرآهُ ينقلبُ.
بينَ الحقيقةِ والخوفِ الذي نَمَتْ،
خطواتُكَ الحيرى… لا تمضي ولا تهربُ.
كأنّكَ البابُ… لا مفتوحَ مسلكِهِ،
ولا أُغلقَ… فصارَ الشكُّ يضطربُ.`
    };
  }

  if (score <= 8) {
    return {
      gem: "الكوارتز الذهبي",
      analysis: `تحمل وعيًا كبيرًا… وربما أكثر مما يجب.
تعرف تناقضاتك وتعيشها بصمت.
الهدوء الذي يراك به الآخرون…
ليس إلا غطاءً لضجيج داخلي مستمر.`,
      poem: `فيكَ ازدحامُ وجوهٍ لا تُصالحها،
وكلُّ صوتٍ… على صمتِكَ يحتربُ.
تمشي وحيدًا… وليسَ الحزنُ يتبعُكَ،
بل أنتَ من بين أحزانٍ لهُ سببُ.
تُبصرُ الكلَّ… حتى ضعتَ منكَ،
كأنّ وعيَكَ… حملٌ لا يُحتملُ.`
    };
  }

  if (score <= 12) {
    return {
      gem: "الأميثيست البنفسجي",
      analysis: `أنت لا تهرب من نفسك…
ترى كل شيء كما هو، دون تزييف.
هذا النوع من الوعي ثقيل،
لكنه يمنحك صدقًا نادرًا لا يملكه الكثير.`,
      poem: `نزعتَ عنكَ ظلالَ الوهمِ قاطبةً،
حتى غدوتَ بلا سترٍ… ولا حُجُبُ.
أبصرتَ نفسَكَ عريًا دونَ مواربةٍ،
فلم يَعُد فيكَ شيءٌ يُرتجى الكذبُ.
ما عدتَ تخشى انكسارًا كنتَ تعرفهُ،
لأنّكَ الكسرُ… إن يُكسر فلا عجبُ.`
    };
  }

  return {
    gem: "الأوبسيديان البركاني",
    analysis: `أنت ترى الحقيقة كما هي دون تجميل.
لا تعتمد على الأوهام أو التبريرات.
وضوحك قوي، لكنه أحيانًا يجعلك قاسيًا على نفسك.`,
    poem: `رأيتَ ما يكفي لتسقطَ الأوهامُ منك،
ولم يبقَ شيءٌ يُجمّلُ صورتَك.
صرتَ الحقيقةَ حينَ انتهى كلُّ تفسير،
وصرتَ أثقلَ من أن تُخفى أو تُعاد صياغتُك.`
  };
}

function showResult() {
  const result = getResult();

  document.getElementById("questionScreen").classList.remove("active");
  document.getElementById("resultScreen").classList.add("active");

  document.getElementById("resultName").innerText = playerName;
  document.getElementById("gem").innerText = result.gem;
  document.getElementById("analysis").innerText = result.analysis;
  document.getElementById("poem").innerText = result.poem;
}

function restartGame() {
  playerName = "";
  current = 0;
  score = 0;
  answers = [];

  document.getElementById("resultScreen").classList.remove("active");
  document.getElementById("startScreen").classList.add("active");

  document.getElementById("nameInput").value = "";
      }
