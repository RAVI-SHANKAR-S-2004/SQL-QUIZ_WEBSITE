
    const questions = [
      {level:"easy",category:"basics",q:"Which command is used to display all rows from employees table?",code:"",options:["SHOW employees;","SELECT * FROM employees;","DISPLAY employees;","GET employees;"],answer:1,explain:"SELECT * FROM employees displays all columns and rows."},
      {level:"easy",category:"basics",q:"Which SQL clause filters rows?",code:"",options:["ORDER BY","WHERE","GROUP BY","HAVING"],answer:1,explain:"WHERE filters records based on a condition."},
      {level:"easy",category:"basics",q:"Which command adds a new row?",code:"",options:["INSERT","UPDATE","DELETE","DROP"],answer:0,explain:"INSERT is used to add new records."},
      {level:"easy",category:"basics",q:"Which command changes existing data?",code:"",options:["INSERT","UPDATE","CREATE","DROP"],answer:1,explain:"UPDATE modifies existing rows."},
      {level:"easy",category:"basics",q:"Which command removes the full table structure?",code:"",options:["DELETE","DROP","TRUNCATE","SELECT"],answer:1,explain:"DROP removes the complete table structure."},
      {level:"easy",category:"basics",q:"Which command removes all rows quickly but keeps table structure?",code:"",options:["DROP","TRUNCATE","SELECT","ALTER"],answer:1,explain:"TRUNCATE removes all rows but keeps the table."},
      {level:"easy",category:"basics",q:"Which command saves transaction changes permanently?",code:"",options:["ROLLBACK","COMMIT","SAVEPOINT","REVOKE"],answer:1,explain:"COMMIT permanently saves the changes."},
      {level:"easy",category:"basics",q:"Which command cancels uncommitted changes?",code:"",options:["COMMIT","ROLLBACK","GRANT","DROP"],answer:1,explain:"ROLLBACK cancels changes before COMMIT."},
      {level:"easy",category:"basics",q:"Which keyword removes duplicate values?",code:"",options:["UNIQUE","DISTINCT","ONLY","REMOVE"],answer:1,explain:"DISTINCT shows unique values."},
      {level:"easy",category:"basics",q:"Which query displays unique department IDs?",code:"",options:["SELECT dept_id FROM employees;","SELECT UNIQUE dept_id FROM employees;","SELECT DISTINCT dept_id FROM employees;","SELECT ONLY dept_id FROM employees;"],answer:2,explain:"SELECT DISTINCT removes duplicate department IDs."},

      {level:"easy",category:"functions",q:"Which function converts text into uppercase?",code:"",options:["LOWER()","UPPER()","LENGTH()","SUBSTR()"],answer:1,explain:"UPPER() converts text to capital letters."},
      {level:"easy",category:"functions",q:"What is the output?",code:"SELECT LENGTH('Oracle') FROM dual;",options:["5","6","7","Oracle"],answer:1,explain:"Oracle has 6 letters."},
      {level:"easy",category:"functions",q:"Which function removes spaces from both sides?",code:"",options:["TRIM()","CUT()","CLEAR()","SPACE()"],answer:0,explain:"TRIM() removes leading and trailing spaces."},
      {level:"easy",category:"functions",q:"What is the output?",code:"SELECT UPPER('sql') FROM dual;",options:["sql","Sql","SQL","error"],answer:2,explain:"UPPER('sql') returns SQL."},
      {level:"easy",category:"functions",q:"Which function returns current Oracle system date?",code:"",options:["CURRENT()","SYSDATE","NOWDATE","TODAY"],answer:1,explain:"SYSDATE returns the current system date in Oracle."},

      {level:"medium",category:"basics",q:"Which query finds total employees?",code:"",options:["SELECT TOTAL(*) FROM employees;","SELECT COUNT(*) FROM employees;","SELECT SUM(*) FROM employees;","SELECT NUMBER(*) FROM employees;"],answer:1,explain:"COUNT(*) counts all rows."},
      {level:"medium",category:"basics",q:"Which query finds maximum salary?",code:"",options:["SELECT HIGH(salary) FROM employees;","SELECT MAX(salary) FROM employees;","SELECT TOP(salary) FROM employees;","SELECT BIG(salary) FROM employees;"],answer:1,explain:"MAX() returns the highest value."},
      {level:"medium",category:"basics",q:"Which query counts employees department-wise?",code:"",options:["SELECT dept_id, COUNT(*) FROM employees GROUP BY dept_id;","SELECT dept_id, COUNT(*) FROM employees;","SELECT COUNT(dept_id) GROUP employees;","SELECT dept_id FROM employees COUNT;"],answer:0,explain:"GROUP BY dept_id creates department groups, COUNT counts rows in each group."},
      {level:"medium",category:"basics",q:"Which clause filters grouped records?",code:"",options:["WHERE","HAVING","ORDER BY","SELECT"],answer:1,explain:"HAVING filters after GROUP BY."},
      {level:"medium",category:"basics",q:"Which query sorts salary from high to low?",code:"",options:["ORDER BY salary ASC","ORDER BY salary DESC","SORT salary HIGH","GROUP BY salary DESC"],answer:1,explain:"DESC means descending order."},

      {level:"medium",category:"functions",q:"What is the output?",code:"SELECT SUBSTR('ORACLE', 1, 3) FROM dual;",options:["ORA","RAC","ACLE","ORACLE"],answer:0,explain:"It starts at position 1 and takes 3 characters."},
      {level:"medium",category:"functions",q:"What is the output?",code:"SELECT REPLACE('Tom', 'o', 'O') FROM dual;",options:["Tom","TOm","tOm","TOM"],answer:1,explain:"Lowercase o is replaced with uppercase O."},
      {level:"medium",category:"functions",q:"Which function rounds 45678 to nearest thousand in Oracle?",code:"",options:["ROUND(45678, -3)","ROUND(45678, 3)","CEIL(45678, 1000)","TRUNCATE(45678)"],answer:0,explain:"ROUND(number, -3) rounds to nearest thousand."},
      {level:"medium",category:"functions",q:"Which query extracts year from hire_date?",code:"",options:["YEAR(hire_date)","EXTRACT(YEAR FROM hire_date)","GETYEAR(hire_date)","DATEYEAR(hire_date)"],answer:1,explain:"EXTRACT(YEAR FROM date_column) extracts year in Oracle."},
      {level:"medium",category:"functions",q:"Which operator is commonly used for concatenation in Oracle?",code:"",options:["+","||","&","CON"],answer:1,explain:"Oracle uses || for string concatenation."},

      {level:"medium",category:"joins",q:"Which join returns only matching rows from both tables?",code:"",options:["LEFT JOIN","RIGHT JOIN","INNER JOIN","FULL JOIN"],answer:2,explain:"INNER JOIN returns only matching rows."},
      {level:"medium",category:"joins",q:"Which join returns all employees and matching department names?",code:"",options:["INNER JOIN","LEFT JOIN","RIGHT JOIN","SELF JOIN"],answer:1,explain:"LEFT JOIN returns all rows from the left table."},
      {level:"medium",category:"joins",q:"Which condition is used to join employee and department table?",code:"",options:["e.salary = d.salary","e.dept_id = d.dept_id","e.name = d.name","e.emp_id = d.dept_id"],answer:1,explain:"dept_id is the common column."},
      {level:"medium",category:"joins",q:"Which join can be used to join a table with itself?",code:"",options:["SELF JOIN","FULL JOIN","RIGHT JOIN","CROSS JOIN"],answer:0,explain:"SELF JOIN joins a table with itself."},
      {level:"hard",category:"joins",q:"Which join returns all rows from both tables, matched or unmatched?",code:"",options:["INNER JOIN","LEFT JOIN","FULL OUTER JOIN","SELF JOIN"],answer:2,explain:"FULL OUTER JOIN returns matched and unmatched rows from both tables."},

      {level:"medium",category:"interview",q:"Which query finds duplicate employee names?",code:"",options:["SELECT name FROM employees WHERE COUNT(name)>1;","SELECT name, COUNT(*) FROM employees GROUP BY name HAVING COUNT(*) > 1;","SELECT duplicate name FROM employees;","SELECT name FROM employees GROUP BY salary;"],answer:1,explain:"GROUP BY groups same names, HAVING COUNT(*) > 1 shows duplicates."},
      {level:"hard",category:"interview",q:"Which query finds second highest salary?",code:"",options:["SELECT MIN(salary) FROM employees;","SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);","SELECT salary FROM employees WHERE salary = 2;","SELECT SECOND(salary) FROM employees;"],answer:1,explain:"First highest salary is excluded, then MAX finds the second highest."},
      {level:"hard",category:"interview",q:"Which statement about TRUNCATE is correct in Oracle?",code:"",options:["WHERE condition is allowed","It removes table structure","It is fast and auto commits","It is same as SELECT"],answer:2,explain:"TRUNCATE is DDL, fast, and auto commits in Oracle."},
      {level:"hard",category:"interview",q:"Which query creates same structure but no data?",code:"",options:["CREATE TABLE emp2 AS SELECT * FROM employees;","CREATE TABLE emp2 AS SELECT * FROM employees WHERE 1=0;","COPY STRUCTURE employees;","CREATE EMPTY employees;"],answer:1,explain:"WHERE 1=0 is always false, so no rows are copied."},
      {level:"hard",category:"interview",q:"Which command gives permission to another user?",code:"",options:["REVOKE","GRANT","COMMIT","ROLLBACK"],answer:1,explain:"GRANT gives privileges to another user."},
      {level:"hard",category:"interview",q:"Which command removes permission from another user?",code:"",options:["GRANT","REVOKE","SAVEPOINT","INDEX"],answer:1,explain:"REVOKE removes granted privileges."},
      {level:"hard",category:"interview",q:"Which operation does MERGE perform?",code:"",options:["Only delete","Only select","Update matching rows and insert non-matching rows","Only create index"],answer:2,explain:"MERGE performs UPSERT: update if matched, insert if not matched."},
      {level:"hard",category:"interview",q:"Normal index allows duplicate values or not?",code:"",options:["Yes, normal index allows duplicates","No, normal index never allows duplicates","Only primary key allows duplicates","Index deletes duplicates"],answer:0,explain:"Normal index allows duplicate values. Unique index does not."},
      {level:"hard",category:"interview",q:"Which command creates a shortcut name for a database object?",code:"",options:["INDEX","SYNONYM","TRIGGER","CURSOR"],answer:1,explain:"SYNONYM creates another name for an object."},
      {level:"hard",category:"interview",q:"Which one is DCL command?",code:"",options:["CREATE","INSERT","GRANT","COMMIT"],answer:2,explain:"GRANT and REVOKE are DCL commands."},

      {level:"medium",category:"plsql",q:"Which block is used to print output in PL/SQL?",code:"",options:["PRINT_LINE","DBMS_OUTPUT.PUT_LINE","SHOW_OUTPUT","DISPLAY_LINE"],answer:1,explain:"DBMS_OUTPUT.PUT_LINE prints output in PL/SQL."},
      {level:"medium",category:"plsql",q:"Which command executes a procedure in SQL*Plus?",code:"",options:["RUN procedure;","EXEC procedure_name;","START PROCEDURE;","CALLING procedure;"],answer:1,explain:"EXEC procedure_name; runs a stored procedure."},
      {level:"hard",category:"plsql",q:"After creating a PL/SQL function in SQL*Plus, which symbol runs/compiles the block?",code:"",options:[";","/","#","@"],answer:1,explain:"Slash / on a new line executes the PL/SQL block."},
      {level:"hard",category:"plsql",q:"What is a trigger?",code:"",options:["A table backup","A PL/SQL block that runs automatically on INSERT, UPDATE, or DELETE","A command to sort data","A command to remove duplicates"],answer:1,explain:"Trigger automatically executes when a database event occurs."},
      {level:"hard",category:"plsql",q:"What is the main difference between function and procedure?",code:"",options:["Function must return a value, procedure need not return a value","Procedure must return a value, function cannot return","Both are exactly same","Function only deletes tables"],answer:0,explain:"Function returns a value. Procedure may or may not return through OUT parameters."},
      {level:"hard",category:"plsql",q:"Which cursor is automatically created by Oracle?",code:"",options:["Explicit cursor","Implicit cursor","Manual cursor","Public cursor"],answer:1,explain:"Oracle automatically creates implicit cursor for SQL statements."},
      {level:"hard",category:"plsql",q:"Which cursor is created manually by programmer?",code:"",options:["Implicit cursor","Explicit cursor","Auto cursor","System cursor"],answer:1,explain:"Explicit cursor is declared and controlled by the programmer."},
      {level:"hard",category:"plsql",q:"Which exception handles division by zero?",code:"",options:["NO_DATA_FOUND","ZERO_DIVIDE","TOO_MANY_ROWS","VALUE_ERROR"],answer:1,explain:"ZERO_DIVIDE handles divide-by-zero error."},
      {level:"hard",category:"plsql",q:"Which part of package declares procedures and functions?",code:"",options:["Package specification","Package body","Trigger body","Cursor body"],answer:0,explain:"Package specification declares public procedures/functions."},
      {level:"hard",category:"plsql",q:"Which part of package contains actual code implementation?",code:"",options:["Package specification","Package body","Synonym","Index"],answer:1,explain:"Package body contains actual implementation."},

      {level:"medium",category:"interview",q:"Which constraint does not allow NULL values?",code:"",options:["UNIQUE","NOT NULL","CHECK","FOREIGN KEY"],answer:1,explain:"NOT NULL forces a column to have a value."},
      {level:"medium",category:"interview",q:"Which constraint uniquely identifies each row?",code:"",options:["PRIMARY KEY","CHECK","DEFAULT","FOREIGN KEY"],answer:0,explain:"PRIMARY KEY uniquely identifies a record."},
      {level:"medium",category:"interview",q:"Which key links child table to parent table?",code:"",options:["Primary key","Foreign key","Unique key","Candidate key"],answer:1,explain:"FOREIGN KEY creates relationship between tables."},
      {level:"hard",category:"interview",q:"Which normal form removes repeating groups?",code:"",options:["1NF","2NF","3NF","BCNF"],answer:0,explain:"1NF removes repeating groups and keeps atomic values."},
      {level:"hard",category:"interview",q:"Which normal form removes transitive dependency?",code:"",options:["1NF","2NF","3NF","UNF"],answer:2,explain:"3NF removes transitive dependency."},
      {level:"hard",category:"interview",q:"ACID property: which one means all operations succeed or none?",code:"",options:["Atomicity","Consistency","Isolation","Durability"],answer:0,explain:"Atomicity means transaction is all-or-nothing."},
      {level:"hard",category:"interview",q:"ACID property: committed data should not be lost. Which one?",code:"",options:["Atomicity","Consistency","Isolation","Durability"],answer:3,explain:"Durability means committed changes are permanent."},
      {level:"medium",category:"basics",q:"Which operator is used with multiple values in WHERE condition?",code:"",options:["IN","BETWEEN","LIKE","AS"],answer:0,explain:"IN checks whether a value matches any value in a list."},
      {level:"medium",category:"basics",q:"Which operator searches a pattern?",code:"",options:["IN","LIKE","BETWEEN","ORDER"],answer:1,explain:"LIKE searches patterns using % and _."},
      {level:"medium",category:"basics",q:"Which symbol represents any number of characters in LIKE?",code:"",options:["_","%","*","?"],answer:1,explain:"% matches zero or more characters."},
      {level:"medium",category:"basics",q:"Which symbol represents exactly one character in LIKE?",code:"",options:["_","%","*","?"],answer:0,explain:"_ matches exactly one character."}
    ];

    let quizQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let correct = 0;
    let selectedAnswers = [];
    let seconds = 0;
    let timer = null;

    const startScreen = document.getElementById("startScreen");
    const quizScreen = document.getElementById("quizScreen");
    const resultScreen = document.getElementById("resultScreen");
    const questionEl = document.getElementById("question");
    const codeBox = document.getElementById("codeBox");
    const optionsEl = document.getElementById("options");
    const feedbackEl = document.getElementById("feedback");
    const nextBtn = document.getElementById("nextBtn");
    const questionNo = document.getElementById("questionNo");
    const scoreText = document.getElementById("scoreText");
    const correctText = document.getElementById("correctText");
    const accuracyText = document.getElementById("accuracyText");
    const timeText = document.getElementById("timeText");
    const progress = document.getElementById("progress");
    const topicPill = document.getElementById("topicPill");
    const levelPill = document.getElementById("levelPill");

    function showScreen(screen) {
      [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove("active"));
      screen.classList.add("active");
    }

    function shuffleArray(array) {
      return [...array].sort(() => Math.random() - 0.5);
    }

    function startQuiz() {
      const count = Number(document.getElementById("questionCount").value);
      const difficulty = document.getElementById("difficulty").value;
      const category = document.getElementById("category").value;

      let filtered = [...questions];
      if (difficulty !== "all" && difficulty !== "unknown") {
        filtered = filtered.filter(q => q.level === difficulty);
      }
      if (category !== "all") {
        filtered = filtered.filter(q => q.category === category);
      }

      if (difficulty === "unknown") {
        const easy = shuffleArray(filtered.filter(q => q.level === "easy"));
        const medium = shuffleArray(filtered.filter(q => q.level === "medium"));
        const hard = shuffleArray(filtered.filter(q => q.level === "hard"));
        quizQuestions = shuffleArray([...easy.slice(0, Math.ceil(count * 0.25)), ...medium.slice(0, Math.ceil(count * 0.4)), ...hard.slice(0, Math.ceil(count * 0.35))]).slice(0, count);
      } else {
        quizQuestions = shuffleArray(filtered).slice(0, count);
      }

      if (quizQuestions.length === 0) {
        alert("No questions found for this selection.");
        return;
      }

      currentIndex = 0;
      score = 0;
      correct = 0;
      selectedAnswers = [];
      seconds = 0;
      showScreen(quizScreen);
      startTimer();
      loadQuestion();
    }

    function startTimer() {
      clearInterval(timer);
      timer = setInterval(() => {
        seconds++;
        const min = String(Math.floor(seconds / 60)).padStart(2, "0");
        const sec = String(seconds % 60).padStart(2, "0");
        timeText.textContent = `${min}:${sec}`;
      }, 1000);
    }

    function getTopicName(topic) {
      const names = {basics:"SQL Basics", functions:"SQL Functions", joins:"Joins", plsql:"PL/SQL", interview:"Interview"};
      return names[topic] || topic;
    }

    function loadQuestion() {
      const current = quizQuestions[currentIndex];
      questionEl.textContent = current.q;
      topicPill.textContent = getTopicName(current.category);
      levelPill.textContent = current.level.toUpperCase();
      questionNo.textContent = `${currentIndex + 1}/${quizQuestions.length}`;
      scoreText.textContent = score;
      correctText.textContent = correct;
      accuracyText.textContent = currentIndex === 0 ? "0%" : `${Math.round((correct / currentIndex) * 100)}%`;
      progress.style.width = `${(currentIndex / quizQuestions.length) * 100}%`;
      feedbackEl.classList.remove("show");
      feedbackEl.innerHTML = "";
      nextBtn.classList.add("hidden");
      optionsEl.innerHTML = "";

      if (current.code) {
        codeBox.style.display = "block";
        codeBox.textContent = current.code;
      } else {
        codeBox.style.display = "none";
        codeBox.textContent = "";
      }

      current.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerHTML = `<span class="letter">${String.fromCharCode(65 + index)}</span><span>${option}</span>`;
        btn.onclick = () => checkAnswer(index);
        optionsEl.appendChild(btn);
      });
    }

    function checkAnswer(selected) {
      const current = quizQuestions[currentIndex];
      const optionBtns = document.querySelectorAll(".option");
      const isCorrect = selected === current.answer;

      optionBtns.forEach((btn, index) => {
        btn.classList.add("disabled");
        if (index === current.answer) btn.classList.add("correct");
        if (index === selected && !isCorrect) btn.classList.add("wrong");
      });

      if (isCorrect) {
        const points = current.level === "easy" ? 5 : current.level === "medium" ? 10 : 15;
        score += points;
        correct++;
      }

      selectedAnswers.push({
        question: current.q,
        code: current.code,
        selected: current.options[selected],
        correctAnswer: current.options[current.answer],
        isCorrect,
        explain: current.explain,
        level: current.level,
        category: current.category
      });

      scoreText.textContent = score;
      correctText.textContent = correct;
      accuracyText.textContent = `${Math.round((correct / (currentIndex + 1)) * 100)}%`;
      feedbackEl.classList.add("show");
      feedbackEl.innerHTML = isCorrect
        ? `<strong>✅ Correct!</strong><br>${current.explain}`
        : `<strong>❌ Wrong!</strong><br>Correct answer: <b>${current.options[current.answer]}</b><br>${current.explain}`;

      nextBtn.classList.remove("hidden");
    }

    function nextQuestion() {
      currentIndex++;
      if (currentIndex < quizQuestions.length) loadQuestion();
      else showResult();
    }

    function getUserLevel(percent, hardAccuracy) {
      if (percent >= 90 && hardAccuracy >= 70) return ["SQL Expert", "Excellent. You can solve advanced SQL and PL/SQL interview questions confidently.", ["Practice real company SQL problems.", "Learn performance tuning and indexing deeply.", "Build one SQL mini project for your resume."]];
      if (percent >= 75) return ["Advanced User", "Strong knowledge. You understand most SQL concepts and can handle interview-level questions.", ["Revise triggers, packages, cursors and subqueries.", "Practice writing queries without seeing options.", "Learn optimization basics."]];
      if (percent >= 55) return ["Intermediate User", "Good base. You know SQL basics but need more practice in joins, subqueries and PL/SQL.", ["Practice joins daily.", "Write 10 queries using GROUP BY and HAVING.", "Revise functions, procedure and cursor."]];
      if (percent >= 35) return ["Beginner User", "You know some basics, but you need to strengthen SQL commands and simple query writing.", ["Start from SELECT, WHERE, ORDER BY.", "Practice INSERT, UPDATE, DELETE.", "Learn aggregate functions first."]];
      return ["New Learner", "You are at starting level. Focus on fundamentals before advanced SQL.", ["Learn table creation and basic SELECT queries.", "Practice WHERE, LIKE, IN and ORDER BY.", "Then move to joins and functions."]];
    }

    function countLevel(level) {
      const total = selectedAnswers.filter(a => a.level === level).length;
      const right = selectedAnswers.filter(a => a.level === level && a.isCorrect).length;
      return {right, total};
    }

    function showResult() {
      clearInterval(timer);
      progress.style.width = "100%";
      showScreen(resultScreen);

      const percent = Math.round((correct / quizQuestions.length) * 100);
      const name = document.getElementById("studentName").value.trim() || "User";
      const hard = countLevel("hard");
      const hardAccuracy = hard.total ? Math.round((hard.right / hard.total) * 100) : 0;
      const [level, desc, advice] = getUserLevel(percent, hardAccuracy);

      document.getElementById("resultTitle").textContent = `Test Completed, ${name}!`;
      document.getElementById("finalScore").textContent = `${percent}%`;
      document.getElementById("scoreCircle").style.setProperty("--angle", `${percent * 3.6}deg`);
      document.getElementById("resultMessage").textContent = `Correct: ${correct}/${quizQuestions.length} | Time: ${timeText.textContent} | Score: ${score} points`;
      document.getElementById("userLevel").textContent = `Your SQL Level: ${level}`;
      document.getElementById("levelDescription").textContent = desc;

      const adviceList = document.getElementById("studyAdvice");
      adviceList.innerHTML = "";
      advice.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        adviceList.appendChild(li);
      });

      const easy = countLevel("easy");
      const medium = countLevel("medium");
      document.getElementById("easyScore").textContent = `${easy.right}/${easy.total}`;
      document.getElementById("mediumScore").textContent = `${medium.right}/${medium.total}`;
      document.getElementById("hardScore").textContent = `${hard.right}/${hard.total}`;
      document.getElementById("totalPoints").textContent = score;
      renderReview();
    }

    function renderReview() {
      const review = document.getElementById("review");
      review.innerHTML = "";
      selectedAnswers.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = `review-item ${item.isCorrect ? "" : "wrong-review"}`;
        div.innerHTML = `
          <h4>${index + 1}. ${item.question}</h4>
          ${item.code ? `<p><b>Code:</b> <code>${item.code}</code></p>` : ""}
          <p><b>Topic:</b> ${getTopicName(item.category)} | <b>Level:</b> ${item.level.toUpperCase()}</p>
          <p><b>Your Answer:</b> ${item.selected}</p>
          <p><b>Correct Answer:</b> ${item.correctAnswer}</p>
          <p><b>Explanation:</b> ${item.explain}</p>
        `;
        review.appendChild(div);
      });
    }

    function restartQuiz() { startQuiz(); }

    function goHome() {
      clearInterval(timer);
      showScreen(startScreen);
    }

    function quitQuiz() {
      if (confirm("Are you sure you want to quit the test?")) {
        clearInterval(timer);
        showScreen(startScreen);
      }
    }

    function showRules() {
      alert("Rules:\n\n1. Unknown Challenge tests mixed difficulty questions.\n2. Easy = 5 points, Medium = 10 points, Hard = 15 points.\n3. Result page shows your SQL level.\n4. You get topic-wise and difficulty-wise analysis.\n5. Review wrong answers and retake until you reach Advanced or Expert level.");
    }