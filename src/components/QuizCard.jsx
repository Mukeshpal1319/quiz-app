export default function QuizCard({
  question,
  selectedOption,
  onSelect,
  questionNumber,
  totalQuestions,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-2xl">

      <p className="text-sm text-gray-500 mb-3">
        Question {questionNumber} of {totalQuestions}
      </p>

      <h2 className="text-xl font-bold text-gray-800 mb-5">
        {question.question}
      </h2>

      {question.code && (
        <pre className="bg-gray-900 text-green-300 p-4 rounded-lg mb-5 overflow-x-auto">
          <code>{question.code}</code>
        </pre>
      )}

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = selectedOption === index;

          return (
            <button
              key={index}
              onClick={() => onSelect(index)}
              disabled={selectedOption !== null}
              className={`w-full text-left p-4 rounded-lg border transition
                ${
                  isSelected
                    ? index === question.correctAnswer
                      ? "bg-green-100 border-green-500 text-green-800"
                      : "bg-red-100 border-red-500 text-red-800"
                    : "border-gray-300 hover:bg-blue-50"
                }
                disabled:cursor-not-allowed`}
            >
              <span className="font-bold mr-3">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {selectedOption !== null && (
        <div
          className={`mt-5 p-4 rounded-lg ${
            selectedOption === question.correctAnswer
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          <h3 className="font-bold mb-2">
            {selectedOption === question.correctAnswer
              ? "Correct Answer!"
              : "Wrong Answer!"}
          </h3>

          {selectedOption !== question.correctAnswer && (
            <p className="mb-2">
              Correct answer: {question.options[question.correctAnswer]}
            </p>
          )}

          <p className="text-sm">{question.explanation}</p>
        </div>
      )}
    </div>
  );
}