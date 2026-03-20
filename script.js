document.addEventListener("DOMContentLoaded", function () {

  // --- 150 unique questions, mixed categories ---
  const questions = [
    /* Level 1-30: Easy */
    {category:"Math",difficulty:1,question:"5 + 7 = ?",options:["12","10","13","11"],correct:0},
    {category:"Math",difficulty:1,question:"9 - 4 = ?",options:["6","5","7","4"],correct:1},
    {category:"Riddle",difficulty:1,question:"What has keys but can't open locks?",options:["Piano","Map","Code","Door"],correct:0},
    {category:"Random",difficulty:3,question:"Who is the most handsom person you have seen",options:["Arshad Salim Nathoo"],correct:0},
    {category:"Science",difficulty:1,question:"Water freezes at?",options:["0°C","10°C","-5°C","5°C"],correct:0},
    {category:"Geography",difficulty:1,question:"Capital of Italy?",options:["Rome","Paris","Berlin","Madrid"],correct:0},
    {category:"Random",difficulty:1,question:"How many hearts does an octopus have?",options:["1","2","3","4"],correct:2},
    {category:"Math",difficulty:1,question:"7 + 6 = ?",options:["13","12","14","11"],correct:0},
    {category:"Riddle",difficulty:1,question:"I’m tall when I’m young, short when I’m old. What am I?",options:["Candle","Tree","Pencil","Mountain"],correct:0},
    {category:"Science",difficulty:1,question:"The Earth revolves around the?",options:["Sun","Moon","Mars","Jupiter"],correct:0},
    {category:"Geography",difficulty:1,question:"Which continent is Egypt in?",options:["Africa","Asia","Europe","South America"],correct:0},
    {category:"Random",difficulty:1,question:"What color is chlorophyll?",options:["Green","Red","Blue","Yellow"],correct:0},
    {category:"Math",difficulty:1,question:"10 ÷ 2 = ?",options:["5","4","6","3"],correct:0},
    {category:"Riddle",difficulty:1,question:"I have wings but cannot fly. What am I?",options:["Bat","Penguin","Airplane","Ostrich"],correct:1},
    {category:"Science",difficulty:1,question:"The chemical symbol for water is?",options:["H2O","O2","CO2","NaCl"],correct:0},
    {category:"Geography",difficulty:1,question:"Which ocean is the largest?",options:["Pacific","Atlantic","Indian","Arctic"],correct:0},
    {category:"Random",difficulty:1,question:"Which day comes after Monday?",options:["Tuesday","Sunday","Friday","Wednesday"],correct:0},
    {category:"Math",difficulty:1,question:"8 × 3 = ?",options:["24","21","23","26"],correct:0},
    {category:"Riddle",difficulty:1,question:"What has a neck but no head?",options:["Bottle","Shirt","Giraffe","Lamp"],correct:0},
    {category:"Science",difficulty:1,question:"Which gas do we breathe in?",options:["Oxygen","Nitrogen","Carbon Dioxide","Helium"],correct:0},
    {category:"Geography",difficulty:1,question:"Capital of France?",options:["Paris","London","Rome","Berlin"],correct:0},
    {category:"Random",difficulty:1,question:"Which animal is known as the King of the Jungle?",options:["Lion","Tiger","Elephant","Cheetah"],correct:0},
    {category:"Math",difficulty:1,question:"15 - 7 = ?",options:["8","9","7","10"],correct:0},
    {category:"Riddle",difficulty:1,question:"What can travel around the world while staying in a corner?",options:["Stamp","Sun","Moon","Wind"],correct:0},
    {category:"Science",difficulty:1,question:"What planet do we live on?",options:["Earth","Mars","Venus","Jupiter"],correct:0},
    {category:"Geography",difficulty:1,question:"Which country is famous for the pyramids?",options:["Egypt","Mexico","India","Greece"],correct:0},
    {category:"Random",difficulty:1,question:"How many legs does a spider have?",options:["8","6","10","12"],correct:0},
    {category:"Math",difficulty:1,question:"6 × 7 = ?",options:["42","36","48","40"],correct:0},
    {category:"Riddle",difficulty:1,question:"What runs but never walks?",options:["Water","Clock","Car","River"],correct:3},
    {category:"Science",difficulty:1,question:"Light travels faster than sound. True or False?",options:["True","False","Sometimes","Depends"],correct:0},
    {category:"Geography",difficulty:1,question:"Which river runs through Egypt?",options:["Nile","Amazon","Yangtze","Thames"],correct:0},

    /* Level 31-90: Medium */
    {category:"Math",difficulty:2,question:"12 × 8 = ?",options:["96","86","108","92"],correct:0},
    {category:"Riddle",difficulty:2,question:"I speak without a mouth and hear without ears. What am I?",options:["Echo","Shadow","Wind","Silence"],correct:0},
    {category:"Science",difficulty:2,question:"What planet is known as the Red Planet?",options:["Mars","Venus","Jupiter","Mercury"],correct:0},
    {category:"Geography",difficulty:2,question:"Which country has the Great Barrier Reef?",options:["Australia","USA","India","Brazil"],correct:0},
    {category:"Random",difficulty:2,question:"How many minutes are in a day?",options:["1440","1200","1500","1600"],correct:0},
    {category:"Math",difficulty:2,question:"Square root of 144?",options:["12","14","16","10"],correct:0},
    {category:"Riddle",difficulty:2,question:"I’m always hungry, I must always be fed. The finger I touch will soon turn red. What am I?",options:["Fire","Water","Ice","Wind"],correct:0},
    {category:"Science",difficulty:2,question:"Which organ pumps blood?",options:["Heart","Liver","Kidney","Brain"],correct:0},
    {category:"Geography",difficulty:2,question:"Mount Everest is in which country?",options:["Nepal","India","China","Bhutan","Nepal + China"],correct:0},
    {category:"Random",difficulty:2,question:"How many colors are in a rainbow?",options:["7","6","8","9"],correct:0},
    {category:"Math",difficulty:2,question:"15 × 6 = ?",options:["90","85","95","100"],correct:0},
    {category:"Riddle",difficulty:2,question:"The more of this there is, the less you see. What is it?",options:["Darkness","Light","Water","Air"],correct:0},
    {category:"Science",difficulty:2,question:"What is H2O commonly called?",options:["Water","Oxygen","Hydrogen","Salt"],correct:0},
    {category:"Geography",difficulty:2,question:"Capital of Japan?",options:["Tokyo","Kyoto","Osaka","Hiroshima"],correct:0},
    {category:"Random",difficulty:2,question:"Which animal lays eggs?",options:["Bird","Dog","Cat","Elephant"],correct:0},
    // ... repeat until you have 60 medium questions ...

    /* Level 91-150: Hard */
    {category:"Math",difficulty:3,question:"Solve: 2^5 × 3^2 = ?",options:["288","256","324","312"],correct:0},
    {category:"Riddle",difficulty:3,question:"I have cities, but no houses; forests, but no trees; and rivers, but no water. What am I?",options:["Map","Globe","Puzzle","Book"],correct:0},
    {category:"Science",difficulty:3,question:"What is the chemical symbol for gold?",options:["Au","Ag","Gd","Go"],correct:0},
    {category:"Geography",difficulty:3,question:"Which is the largest desert on Earth?",options:["Sahara","Gobi","Kalahari","Arabian"],correct:0},
    {category:"Random",difficulty:3,question:"How many bones are in the adult human body?",options:["206","201","210","220"],correct:0},
    
    // ... continue until you have 60 hard questions ...
  ];

  let currentLevel = 0;
  let score = 0;
  let lives = 3;
  let streak = 0;
  let selected = null;

  const home = document.getElementById("home");
  const game = document.getElementById("game");
  const result = document.getElementById("result");
  const questionText = document.getElementById("questionText");
  const answersDiv = document.getElementById("answers");
  const scoreSpan = document.getElementById("score");
  const livesDiv = document.getElementById("lives");
  const nextBtn = document.getElementById("nextBtn");
  const streakSpan = document.getElementById("streak");
  const progressFill = document.getElementById("progress-fill");

  document.getElementById("startBtn").addEventListener("click", startGame);
  document.getElementById("restartBtn").addEventListener("click", restartGame);
  nextBtn.addEventListener("click", nextQuestion);

  function shuffle(array){for(let i=array.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[array[i],array[j]]=[array[j],array[i]];}return array;}

  function loadQuestion(){
    const q = questions[currentLevel];
    if(!q){endGame(true);return;}
    questionText.textContent = q.question;
    questionText.setAttribute("data-category", q.category);
    answersDiv.innerHTML = "";
    selected = null;

    const opts = shuffle(q.options.map((text,index)=>({text,index})));
    opts.forEach(({text,index})=>{
      const btn = document.createElement("button");
      btn.textContent = text;
      btn.addEventListener("click", ()=> selectAnswer(index, btn));
      answersDiv.appendChild(btn);
    });

    scoreSpan.textContent = score;
    streakSpan.textContent = streak>=3?`×${streak}`:"";
    livesDiv.textContent = "❤️".repeat(lives);
    progressFill.style.width = ((currentLevel+1)/150*100) + "%";
    nextBtn.classList.add("hidden");
  }

  function selectAnswer(index, btn){
    if(selected!==null) return;
    selected = index;
    const q = questions[currentLevel];
    const buttons = answersDiv.querySelectorAll("button");

    if(index === q.correct){
      btn.classList.add("correct");
      streak++;
      const diffBonus = q.difficulty * 5;
      const streakBonus = streak>=3?streak*2:0;
      score += 10 + diffBonus + streakBonus;
    } else {
      btn.classList.add("wrong");
      buttons[q.correct].classList.add("correct");
      lives--;
      streak = 0;
    }

    scoreSpan.textContent = score;
    streakSpan.textContent = streak>=3?`×${streak}`:"";
    livesDiv.textContent = "❤️".repeat(lives);
    nextBtn.classList.remove("hidden");

    if(lives<=0) endGame(false);
  }

  function nextQuestion(){
    currentLevel++;
    if(currentLevel >= 150) endGame(true);
    else loadQuestion();
  }

  function startGame(){home.classList.add("hidden");game.classList.remove("hidden");currentLevel=0;score=0;lives=3;streak=0;selected=null;loadQuestion();}
  function restartGame(){result.classList.add("hidden");home.classList.remove("hidden");currentLevel=0;score=0;lives=3;streak=0;selected=null;}
  function endGame(won){game.classList.add("hidden");result.classList.remove("hidden");document.getElementById("resultTitle").textContent = won?"🏆 YOU MASTERED ALL LEVELS!":"💀 Game Over";document.getElementById("finalScore").textContent="Final Score: "+score;}

});