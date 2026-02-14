// ============================================================================
// R PROGRAMMING SKILLS QUIZ GENERATOR
// ============================================================================

import * as readline from 'readline';

// ============================================================================
// INTERFACES AND TYPES
// ============================================================================

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  score: number;
  // LISTS - Map is a list-like data structure
  categoryBreakdown: Map<string, { correct: number; total: number }>;
}

interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

// ============================================================================
// EXCEPTIONS
// ============================================================================

// HANDLING EXCEPTIONS - Custom exception classes
class QuizException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'QuizException';
  }
}

// HANDLING EXCEPTIONS - Invalid answer exception
class InvalidAnswerException extends QuizException {
  constructor(answer: number, maxOptions: number) {
    super(`Invalid answer: ${answer}. Please select between 1 and ${maxOptions}`);
    this.name = 'InvalidAnswerException';
  }
}

// HANDLING EXCEPTIONS - Empty quiz exception
class EmptyQuizException extends QuizException {
  constructor() {
    super('Cannot start quiz: No questions available');
    this.name = 'EmptyQuizException';
  }
}

// HANDLING EXCEPTIONS - Invalid menu choice exception
class InvalidMenuChoiceException extends QuizException {
  constructor(choice: string) {
    super(`Invalid menu choice: "${choice}". Please enter a number between 1 and 6.`);
    this.name = 'InvalidMenuChoiceException';
  }
}

// ============================================================================
// QUESTION BANK - R PROGRAMMING SKILLS QUESTIONS
// ============================================================================

// CLASSES - QuestionBank class
class QuestionBank {
  // LISTS - Array of quiz questions
  private questions: QuizQuestion[] = [
    // ========== EASY QUESTIONS ==========
    {
      id: 1,
      question: 'What is R primarily used for?',
      options: [
        'Web development',
        'Statistical computing and data analysis',
        'Mobile app development',
        'Game development'
      ],
      correctAnswer: 1,
      category: 'Introduction',
      difficulty: 'easy'
    },
    {
      id: 2,
      question: 'Which operator is preferred for variable assignment in R?',
      options: ['!=', '<-', ':=', '=='],
      correctAnswer: 1,
      category: 'Variables',
      difficulty: 'easy'
    },
    {
      id: 3,
      question: 'Which symbol is used for comments in R?',
      options: ['//', '/*', '#', '--'],
      correctAnswer: 2,
      category: 'Basics',
      difficulty: 'easy'
    },
    {
      id: 4,
      question: 'What is the correct way to get help on the mean function?',
      options: ['?mean', 'help.mean()', 'mean.help()', 'help[mean]'],
      correctAnswer: 0,
      category: 'Help Functions',
      difficulty: 'easy'
    },
    {
      id: 5,
      question: 'Which function is used to combine values into a vector?',
      options: ['combine()', 'vector()', 'c()', 'v()'],
      correctAnswer: 2,
      category: 'Vectors',
      difficulty: 'easy'
    },
    {
      id: 6,
      question: 'What does NA represent in R?',
      options: [
        'Not Assigned',
        'Not Available (missing value)',
        'Null Array',
        'Numeric Array'
      ],
      correctAnswer: 1,
      category: 'Special Values',
      difficulty: 'easy'
    },
    {
      id: 7,
      question: 'Which function creates an identity matrix in R?',
      options: ['diag()', 'identity()', 'I()', 'eye()'],
      correctAnswer: 0,
      category: 'Special Matrices',
      difficulty: 'easy'
    },
    {
      id: 8,
      question: 'Which function transposes a matrix?',
      options: ['transpose()', 't()', 'trans()', 'flip()'],
      correctAnswer: 1,
      category: 'Matrix Operations',
      difficulty: 'easy'
    },
    {
      id: 9,
      question: 'How do you bind matrices column-wise?',
      options: ['rbind()', 'cbind()', 'bind.cols()', 'col.bind()'],
      correctAnswer: 1,
      category: 'Combining Matrices',
      difficulty: 'easy'
    },
    {
      id: 10,
      question: 'What function calculates the determinant of a matrix?',
      options: ['determinant()', 'det()', 'determ()', 'calc.det()'],
      correctAnswer: 1,
      category: 'Matrix Functions',
      difficulty: 'easy'
    },

    // ========== MEDIUM QUESTIONS ==========
    {
      id: 11,
      question: 'What will be the result of: 17 %% 5 in R?',
      options: ['3.4', '3', '2', '5'],
      correctAnswer: 2,
      category: 'Operators',
      difficulty: 'medium'
    },
    {
      id: 12,
      question: 'What does R use for indexing vectors?',
      options: ['0-based indexing', '1-based indexing', '2-based indexing', 'No indexing'],
      correctAnswer: 1,
      category: 'Vectors',
      difficulty: 'medium'
    },
    {
      id: 13,
      question: 'How do you specify an integer in R?',
      options: ['Add "i" suffix', 'Add "L" suffix', 'Add "int" prefix', 'Use int() function'],
      correctAnswer: 1,
      category: 'Data Types',
      difficulty: 'medium'
    },
    {
      id: 14,
      question: 'What will seq(0, 10, by=2) produce?',
      options: [
        'Numbers from 0 to 10',
        'Odd numbers from 0 to 10',
        'Numbers from 2 to 10',
        'Even numbers from 0 to 10'
      ],
      correctAnswer: 3,
      category: 'Vectors',
      difficulty: 'medium'
    },
    {
      id: 15,
      question: 'What parameter is needed to calculate mean with NA values?',
      options: ['ignore.na = TRUE', 'remove.na = TRUE', 'na.rm = TRUE', 'skip.na = TRUE'],
      correctAnswer: 2,
      category: 'Statistical Functions',
      difficulty: 'medium'
    },
    {
      id: 16,
      question: 'Which of these is NOT a basic data type in R?',
      options: ['Numeric', 'Character', 'Logical', 'Float'],
      correctAnswer: 3,
      category: 'Data Types',
      difficulty: 'medium'
    },
    {
      id: 17,
      question: 'How does the matrix() function fill values by default?',
      options: ['By row', 'By column', 'Randomly', 'Diagonally'],
      correctAnswer: 1,
      category: 'Matrices',
      difficulty: 'medium'
    },
    {
      id: 18,
      question: 'What function is used to find the inverse of a matrix?',
      options: ['inverse()', 'inv()', 'solve()', 'invert()'],
      correctAnswer: 2,
      category: 'Matrix Operations',
      difficulty: 'medium'
    },
    {
      id: 19,
      question: 'What does the rep() function do in R?',
      options: [
        'Replaces values in a vector',
        'Repeats elements of a vector',
        'Reports statistical results',
        'Represents data graphically'
      ],
      correctAnswer: 1,
      category: 'Vector Functions',
      difficulty: 'medium'
    },
    {
      id: 20,
      question: 'Which function creates a sequence of numbers in R?',
      options: ['sequence()', 'range()', 'numbers()', 'seq()'],
      correctAnswer: 3,
      category: 'Vector Generation',
      difficulty: 'medium'
    },

    // ========== HARD QUESTIONS ==========
    {
      id: 21,
      question: 'What operator is used for matrix multiplication in R?',
      options: ['*', 'x', '%*%', '**'],
      correctAnswer: 2,
      category: 'Matrix Operations',
      difficulty: 'hard'
    },
    {
      id: 22,
      question: 'What is the difference between <- and = in R assignment?',
      options: [
        'No difference, they are interchangeable',
        '<- is for assignment, = is for function arguments',
        '= is newer and preferred over <-',
        '<- works only in global environment'
      ],
      correctAnswer: 1,
      category: 'Advanced Concepts',
      difficulty: 'hard'
    },
    {
      id: 23,
      question: 'Which function applies a function to margins of an array or matrix?',
      options: ['sapply()', 'lapply()', 'apply()', 'tapply()'],
      correctAnswer: 2,
      category: 'Apply Family',
      difficulty: 'hard'
    },
    {
      id: 24,
      question: 'What does the three dots (...) represent in R function arguments?',
      options: [
        'Ellipsis for missing code',
        'Variable number of arguments',
        'Comment placeholder',
        'Line continuation marker'
      ],
      correctAnswer: 1,
      category: 'Functions',
      difficulty: 'hard'
    },
    {
      id: 25,
      question: 'Which package management system does R use?',
      options: ['pip', 'npm', 'CRAN', 'Maven'],
      correctAnswer: 2,
      category: 'Packages',
      difficulty: 'hard'
    },
    {
      id: 26,
      question: 'What is lexical scoping in R?',
      options: [
        'Scoping based on where variables are defined',
        'Scoping based on where functions are called',
        'A type of matrix operation',
        'A method for sorting data'
      ],
      correctAnswer: 0,
      category: 'Advanced Concepts',
      difficulty: 'hard'
    },
    {
      id: 27,
      question: 'Which function creates a closure in R?',
      options: [
        'make.closure()',
        'Any function that returns another function',
        'closure()',
        'function.factory()'
      ],
      correctAnswer: 1,
      category: 'Functions',
      difficulty: 'hard'
    },
    {
      id: 28,
      question: 'What is the purpose of the with() function in R?',
      options: [
        'To create loops',
        'To evaluate expressions in a data environment',
        'To write data to files',
        'To format output strings'
      ],
      correctAnswer: 1,
      category: 'Data Manipulation',
      difficulty: 'hard'
    },
    {
      id: 29,
      question: 'Which function is used for non-standard evaluation in R?',
      options: ['quote()', 'substitute()', 'eval()', 'All of the above'],
      correctAnswer: 3,
      category: 'Metaprogramming',
      difficulty: 'hard'
    },
    {
      id: 30,
      question: 'What does R6 refer to in R programming?',
      options: [
        'A version of R',
        'An object-oriented programming system',
        'A statistical test',
        'A data visualization package'
      ],
      correctAnswer: 1,
      category: 'Object-Oriented R',
      difficulty: 'hard'
    }
  ];

  getQuestions(): QuizQuestion[] {
    return this.questions;
  }

  getQuestionsByCategory(category: string): QuizQuestion[] {
    // LISTS - Using filter on array
    return this.questions.filter(q => q.category === category);
  }

  getQuestionsByDifficulty(difficulty: 'easy' | 'medium' | 'hard'): QuizQuestion[] {
    // LISTS - Using filter on array
    return this.questions.filter(q => q.difficulty === difficulty);
  }

  getRandomQuestions(count: number): QuizQuestion[] {
    // LISTS - Array manipulation with sort and slice
    const shuffled = [...this.questions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, this.questions.length));
  }
}

// ============================================================================
// QUIZ SESSION CLASS
// ============================================================================

// CLASSES - QuizSession class
class QuizSession {
  private questions: QuizQuestion[];
  private currentQuestionIndex: number = 0;
  // LISTS - Array of user answers
  private userAnswers: UserAnswer[] = [];
  private startTime: Date;
  private endTime?: Date;

  constructor(questions: QuizQuestion[]) {
    // HANDLING EXCEPTIONS - Throwing exception for empty quiz
    if (questions.length === 0) {
      throw new EmptyQuizException();
    }
    this.questions = questions;
    this.startTime = new Date();
  }

  getCurrentQuestion(): QuizQuestion | null {
    if (this.currentQuestionIndex >= this.questions.length) {
      return null;
    }
    return this.questions[this.currentQuestionIndex];
  }

  answerQuestion(answer: number): void {
    const currentQuestion = this.getCurrentQuestion();
    if (!currentQuestion) {
      // HANDLING EXCEPTIONS - Throwing exception
      throw new QuizException('No current question available');
    }

    // HANDLING EXCEPTIONS - Validating and throwing exception
    if (answer < 1 || answer > currentQuestion.options.length) {
      throw new InvalidAnswerException(answer, currentQuestion.options.length);
    }

    const isCorrect = answer - 1 === currentQuestion.correctAnswer;
    // LISTS - Adding to array
    this.userAnswers.push({
      questionId: currentQuestion.id,
      selectedAnswer: answer - 1,
      isCorrect
    });

    this.currentQuestionIndex++;
  }

  isComplete(): boolean {
    return this.currentQuestionIndex >= this.questions.length;
  }

  getProgress(): { current: number; total: number } {
    return {
      current: this.currentQuestionIndex,
      total: this.questions.length
    };
  }

  getResults(): QuizResult {
    this.endTime = new Date();

    // LISTS - Using filter on array
    const correctAnswers = this.userAnswers.filter(a => a.isCorrect).length;
    const totalQuestions = this.questions.length;
    const score = (correctAnswers / totalQuestions) * 100;

    // LISTS - Map data structure for category breakdown
    const categoryBreakdown = new Map<string, { correct: number; total: number }>();

    // LISTS - forEach iteration over array
    this.questions.forEach((question, index) => {
      const category = question.category;
      if (!categoryBreakdown.has(category)) {
        categoryBreakdown.set(category, { correct: 0, total: 0 });
      }

      const stats = categoryBreakdown.get(category)!;
      stats.total++;
      if (this.userAnswers[index]?.isCorrect) {
        stats.correct++;
      }
    });

    return {
      totalQuestions,
      correctAnswers,
      incorrectAnswers: totalQuestions - correctAnswers,
      score: Math.round(score * 100) / 100,
      categoryBreakdown
    };
  }

  getTimeTaken(): number {
    const end = this.endTime || new Date();
    return Math.floor((end.getTime() - this.startTime.getTime()) / 1000);
  }
}

// ============================================================================
// QUIZ MANAGER CLASS
// ============================================================================

// CLASSES - QuizManager class
class QuizManager {
  private questionBank: QuestionBank;
  // LISTS - Array of quiz sessions
  private sessions: QuizSession[] = [];

  constructor() {
    this.questionBank = new QuestionBank();
  }

  createQuiz(options: {
    questionCount?: number;
    category?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
  }): QuizSession {
    let questions: QuizQuestion[];

    if (options.category) {
      questions = this.questionBank.getQuestionsByCategory(options.category);
    } else if (options.difficulty) {
      questions = this.questionBank.getQuestionsByDifficulty(options.difficulty);
    } else if (options.questionCount) {
      questions = this.questionBank.getRandomQuestions(options.questionCount);
    } else {
      questions = this.questionBank.getQuestions();
    }

    const session = new QuizSession(questions);
    // LISTS - Adding to array
    this.sessions.push(session);
    return session;
  }

  getAllCategories(): string[] {
    // LISTS - Set and Array.from
    const categories = new Set<string>();
    this.questionBank.getQuestions().forEach(q => categories.add(q.category));
    return Array.from(categories);
  }

  // RECURSION - Recursive function to calculate bonus (Using factorial)
  calculateBonusPoints(level: number): number {
    // Base case: recursion stops when level <= 0
    if (level <= 0) return 1;
    // Recursive case: calls itself with level - 1
    return level * this.calculateBonusPoints(level - 1);
  }
}

// ============================================================================
// ASYNC UTILITY FUNCTIONS
// ============================================================================

// ASYNCHRONOUS FUNCTIONS - Async function with Promise
async function saveResults(result: QuizResult): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // DISPLAY OUTPUT TO TERMINAL
      console.log('\n>> Saving results...');
      resolve(true);
    }, 1000);
  });
}

// ASYNCHRONOUS FUNCTIONS - Async loading animation
async function displayLoadingAnimation(message: string, duration: number): Promise<void> {
  const frames = ['|', '/', '-', '\\'];
  let frameIndex = 0;

  return new Promise((resolve) => {
    const interval = setInterval(() => {
      // DISPLAY OUTPUT TO TERMINAL
      process.stdout.write(`\r${frames[frameIndex]} ${message}`);
      frameIndex = (frameIndex + 1) % frames.length;
    }, 80);

    setTimeout(() => {
      clearInterval(interval);
      process.stdout.write('\r' + ' '.repeat(message.length + 3) + '\r');
      resolve();
    }, duration);
  });
}

// ============================================================================
// DISPLAY UTILITY FUNCTIONS
// ============================================================================

// CLASSES - DisplayUtils class
class DisplayUtils {
  // DISPLAY OUTPUT TO TERMINAL - Welcome screen
  static displayWelcome(): void {
    console.clear();
    console.log('+================================================================+');
    console.log('|                                                                |');
    console.log('|              R PROGRAMMING QUIZ GENERATOR                      |');
    console.log('|                                                                |');
    console.log('|          Test Your Knowledge of R Programming                  |');
    console.log('|                                                                |');
    console.log('+================================================================+');
    console.log();
  }

  // DISPLAY OUTPUT TO TERMINAL - Display question
  static displayQuestion(question: QuizQuestion, questionNumber: number, total: number): void {
    console.log('\n' + '='.repeat(65));
    console.log(`  Question ${questionNumber}/${total} - Category: ${question.category}`);
    console.log(`Difficulty: ${'⭐'.repeat(question.difficulty === 'easy' ? 1 : question.difficulty === 'medium' ? 2 : 3)}`);
    console.log('='.repeat(65));
    console.log(`\n  ${question.question}\n`);

    // LISTS - forEach iteration over options array
    question.options.forEach((option, index) => {
      console.log(`    ${index + 1}. ${option}`);
    });
    console.log();
  }

  // DISPLAY OUTPUT TO TERMINAL - Display quiz results
  static displayResults(result: QuizResult, timeTaken: number): void {
    console.log('\n' + '='.repeat(65));
    console.log('                      QUIZ RESULTS');
    console.log('='.repeat(65));
    console.log(`\n  ✓ Correct Answers:   ${result.correctAnswers}/${result.totalQuestions}`);
    console.log(`  ✗ Incorrect Answers: ${result.incorrectAnswers}/${result.totalQuestions}`);
    console.log(`  Score:                  ${result.score.toFixed(2)}%`);
    console.log(`  Time Taken:             ${timeTaken} seconds`);

    console.log('\n  Category Breakdown:');
    console.log('  ' + '-'.repeat(61));
    // LISTS - forEach iteration over Map
    result.categoryBreakdown.forEach((stats, category) => {
      const percentage = (stats.correct / stats.total * 100).toFixed(1);
      console.log(`    ${category.padEnd(25)} ${stats.correct}/${stats.total} (${percentage}%)`);
    });

    console.log('\n' + '='.repeat(65));
    if (result.score >= 90) {
      console.log('  EXCELLENT! You have mastered R programming basics!');
    } else if (result.score >= 70) {
      console.log('  Good job! Keep practicing to improve further!');
    } else if (result.score >= 50) {
      console.log('  Fair performance. Review the materials!');
    } else {
      console.log('  Keep studying! Practice makes perfect!');
    }
    console.log('='.repeat(65) + '\n');
  }

  // DISPLAY OUTPUT TO TERMINAL - Display menu
  static displayMenu(): void {
    console.log('\n+-------------------------------------------------------+');
    console.log('|                   QUIZ OPTIONS                         |');
    console.log('+-------------------------------------------------------+');
    console.log('|  1. Quick Quiz (10 random questions)                   |');
    console.log('|  2. Full Quiz (all questions)                          |');
    console.log('|  3. Easy Questions Only                                |');
    console.log('|  4. Medium Questions Only                              |');
    console.log('|  5. Hard Questions Only                                |');
    console.log('|  6. Exit                                               |');
    console.log('+-------------------------------------------------------+');
  }
}

// ============================================================================
// CONSOLE INPUT HANDLER
// ============================================================================

// CLASSES - ConsoleInput class
class ConsoleInput {
  private rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
  }

  // ASYNCHRONOUS FUNCTIONS - Async user input
  async question(prompt: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(prompt, (answer) => {
        resolve(answer.trim());
      });
    });
  }

  close(): void {
    this.rl.close();
  }
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

// CLASSES - Main QuizApplication class
class QuizApplication {
  private manager: QuizManager;
  private input: ConsoleInput;

  constructor() {
    this.manager = new QuizManager();
    this.input = new ConsoleInput();
  }

  // ASYNCHRONOUS FUNCTIONS - Main async run function
  async run(): Promise<void> {
    // DISPLAY OUTPUT TO TERMINAL
    DisplayUtils.displayWelcome();

    let running = true;
    while (running) {
      DisplayUtils.displayMenu();

      // ----------------------------------------------------------------
      // MENU INPUT WITH EXCEPTION HANDLING
      // ----------------------------------------------------------------
      let choice: string = '';
      let validMenuChoice = false;

      while (!validMenuChoice) {
        // HANDLING EXCEPTIONS - Try-catch block
        try {
          choice = await this.input.question('\nEnter your choice (1-6): ');

          // Validate menu input
          const validChoices = ['1', '2', '3', '4', '5', '6'];
          if (!validChoices.includes(choice)) {
            // HANDLING EXCEPTIONS - Throwing custom exception
            throw new InvalidMenuChoiceException(choice);
          }
          validMenuChoice = true;
        } catch (error) {
          // HANDLING EXCEPTIONS - Catching and handling exception
          if (error instanceof InvalidMenuChoiceException) {
            // DISPLAY OUTPUT TO TERMINAL
            console.log(`\n  [!] ${error.message}`);
            console.log('  [i] Please choose one of the options below:');
            DisplayUtils.displayMenu();
          } else {
            throw error; // Re-throw unexpected errors
          }
        }
      }

      // Process the validated choice
      // HANDLING EXCEPTIONS - Try-catch block
      try {
        switch (choice) {
          case '1':
            await this.runQuiz({ questionCount: 10 });
            break;
          case '2':
            await this.runQuiz({});
            break;
          case '3':
            await this.runQuiz({ difficulty: 'easy' });
            break;
          case '4':
            await this.runQuiz({ difficulty: 'medium' });
            break;
          case '5':
            await this.runQuiz({ difficulty: 'hard' });
            break;
          case '6':
            running = false;
            // DISPLAY OUTPUT TO TERMINAL
            console.log('\n  Thank you for using R Programming Skills Quiz Generator!\n');
            break;
        }
      } catch (error) {
        // HANDLING EXCEPTIONS - Catching QuizException
        if (error instanceof QuizException) {
          console.log(`\n  [!] Error: ${error.message}\n`);
        } else {
          console.log('\n  [!] An unexpected error occurred.\n');
        }
      }
    }

    this.input.close();
  }

  // ASYNCHRONOUS FUNCTIONS - Async runQuiz function
  private async runQuiz(options: {
    questionCount?: number;
    difficulty?: 'easy' | 'medium' | 'hard';
  }): Promise<void> {
    // ASYNCHRONOUS FUNCTIONS - Await async function
    await displayLoadingAnimation('Preparing quiz', 1500);

    const session = this.manager.createQuiz(options);
    // DISPLAY OUTPUT TO TERMINAL
    console.log("\n  Quiz is ready! Let's begin!\n");

    await this.sleep(1000);

    while (!session.isComplete()) {
      const question = session.getCurrentQuestion();
      if (!question) break;

      const progress = session.getProgress();
      // DISPLAY OUTPUT TO TERMINAL
      DisplayUtils.displayQuestion(question, progress.current + 1, progress.total);

      // ----------------------------------------------------------------
      // ANSWER INPUT WITH EXCEPTION HANDLING
      // ----------------------------------------------------------------

      let validAnswer = false;
      while (!validAnswer) {
        try {
          const answer = await this.input.question('  Your answer (1-4): ');
          const answerNum = Number(answer);
          // HANDLING EXCEPTIONS - Throwing exception for invalid input
          if (isNaN(answerNum) || !Number.isInteger(answerNum)) {
            throw new InvalidAnswerException(0, question.options.length);
          }

          session.answerQuestion(answerNum);
          validAnswer = true; // break out of validation loop

          console.log('  >> Answer recorded!\n');
          await this.sleep(500);
        } catch (error) {
          // HANDLING EXCEPTIONS - Catching InvalidAnswerException
          if (error instanceof InvalidAnswerException) {
            // DISPLAY OUTPUT TO TERMINAL
            console.log(`\n  [!] ${error.message}`);
            console.log('  [i] Try again - choose from the options shown:\n');
            // Re-display the same question with options
            DisplayUtils.displayQuestion(question, progress.current + 1, progress.total);
          } else {
            throw error; // Re-throw unexpected errors
          }
        }
      }
    }

    // ASYNCHRONOUS FUNCTIONS - Await async animation
    await displayLoadingAnimation('Calculating results', 2000);

    const results = session.getResults();
    const timeTaken = session.getTimeTaken();

    // DISPLAY OUTPUT TO TERMINAL
    DisplayUtils.displayResults(results, timeTaken);

    // ASYNCHRONOUS FUNCTIONS - Await async save
    await saveResults(results);
    // DISPLAY OUTPUT TO TERMINAL
    console.log('  Results saved successfully!\n');

    // RECURSION - Calling recursive function
    const bonusLevel = Math.floor(results.score / 25);
    if (bonusLevel > 0) {
      const bonusPoints = this.manager.calculateBonusPoints(bonusLevel);
      // DISPLAY OUTPUT TO TERMINAL
      console.log(`  Bonus Points: ${bonusPoints}\n`);
    }

    await this.input.question('  Press Enter to continue...');
  }

  // ASYNCHRONOUS FUNCTIONS - Sleep utility function
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// ============================================================================
// APPLICATION ENTRY POINT
// ============================================================================

// ASYNCHRONOUS FUNCTIONS - Main async entry point
async function main(): Promise<void> {
  // HANDLING EXCEPTIONS - Top-level try-catch
  try {
    const app = new QuizApplication();
    await app.run();
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

// Run the application
main();