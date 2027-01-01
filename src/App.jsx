import { useState } from "react";
import { questions } from "./data/questions";
import QuizCard from "./components/QuizCard";

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const question = questions[currentQuestion];

  function handleOptionSelect(index) {
    if (selectedOption !== null) return;

    setSelectedOption(index);

    if (index === question.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-900 px-4 py-10">
      {/* Header */}
      <header className="text-center mb-10">
        <div className="inline-block bg-blue-500/10 border border-blue-400/20 px-4 py-2 rounded-full mb-5">
          <span className="text-blue-300 text-sm font-semibold">
            ✦ Test Your Programming Skills
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          C Programming <span className="text-blue-400">Quiz</span>
        </h1>

        <p className="text-gray-400 mt-3 text-sm md:text-base">
          Challenge yourself and test your C programming knowledge.
        </p>
      </header>

      <main className="flex justify-center">
        {quizFinished ? (
          /* Result Section */
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 shadow-2xl rounded-3xl p-8 md:p-12 text-center w-full max-w-2xl">
            <div className="text-6xl mb-5">🏆</div>

            <h2 className="text-3xl font-bold text-white mb-4">
              Quiz Completed!
            </h2>

            <p className="text-4xl font-extrabold text-blue-400 mb-3">
              {score} / {questions.length}
            </p>

            <p className="text-gray-300 mb-8">
              You answered {score} questions correctly.
            </p>

            <button
              onClick={restartQuiz}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition-all duration-300 hover:scale-105"
            >
              ↻ Restart Quiz
            </button>
          </div>
        ) : (
          <div className="w-full max-w-2xl">
            {/* Progress Information */}
            <div className="flex justify-between items-center mb-3 text-sm">
              <span className="text-gray-300 font-medium">
                Question {currentQuestion + 1} of {questions.length}
              </span>

              <span className="text-blue-400 font-bold">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-6 bg-white/10 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full transition-all duration-500"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            {/* Quiz Card */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/20 p-5 md:p-8">
              <QuizCard
                question={question}
                selectedOption={selectedOption}
                onSelect={handleOptionSelect}
                questionNumber={currentQuestion + 1}
                totalQuestions={questions.length}
              />

              {/* Next Button */}
              <div className="flex justify-end mt-8">
                <button
                  onClick={handleNext}
                  disabled={selectedOption === null}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-white px-7 py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1"
                >
                  {currentQuestion === questions.length - 1
                    ? "Finish Quiz →"
                    : "Next Question →"}
                </button>
              </div>
            </div>

            <p className="text-center text-gray-500 text-xs mt-6">
              Think carefully before selecting your answer.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center mt-12 text-gray-500 text-sm">
        © 2027 Quiz App. Learn • Practice • Improve
      </footer>
    </div>
  );
}

export default App;
