"use client";

interface QuestionCardProps {
  index: number;
  questionText: string;
  type: "mcq" | "text";
  choices?: string[];
  isRequired: boolean;
}

export default function QuestionForm() {
  const questions: QuestionCardProps[] = [
    {
      index: 1,
      questionText: "What's your favorite language?",
      type: "mcq",
      choices: ["JavaScript", "Python", "Go"],
      isRequired: true,
    },
    {
      index: 2,
      questionText: "Tell us about your experience with the training.",
      type: "text",
      isRequired: true,
    },
    {
      index: 3,
      questionText: "ما مدى رضاك المحتوى؟",
      type: "mcq",
      choices: ["ممتاز", "جيد", "ضعيف"],
      isRequired: true,
    },
  ];

  return (
    <div className="space-y-6">
      {questions.map((question) => (
        <div
          key={question.index}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="flex justify-between gap-6">
            {/* Left Side */}
            <div className="flex flex-1 gap-4">
              {/* Number */}
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-cyan-500 font-bold text-white">
                {question.index}
              </div>

              {/* Question */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold">
                  {question.questionText}
                </h2>

                {question.type === "mcq" ? (
                  <div className="mt-4 space-y-2">
                    {question.choices?.map((choice, index) => (
                      <label
                        key={index}
                        className="flex items-center gap-2"
                      >
                        <input type="radio" disabled />
                        <span>{choice}</span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <textarea
                    disabled
                    placeholder="Write your answer here..."
                    className="mt-4 h-28 w-full rounded-lg border border-gray-300 p-3"
                  />
                )}

                {question.isRequired && (
                  <span className="mt-4 inline-block rounded-full bg-cyan-100 px-3 py-1 text-xs font-medium text-cyan-600">
                    Required
                  </span>
                )}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-col items-end justify-between">
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-600">
                {question.type === "mcq"
                  ? "Multiple Choice"
                  : "Text Input"}
              </span>

              <div className="mt-8 flex gap-3">
                <button className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-100">
                  ✏ Edit
                </button>

                <button className="rounded-lg border border-red-300 px-4 py-2 text-sm text-red-500 hover:bg-red-50">
                  🗑 Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}