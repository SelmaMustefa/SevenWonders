import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS, SITE_COPY } from '../data';
import { evaluateQuiz } from '../utils/wondersLogic';
import { EditorialDivider, MagneticButton, MaskedLineReveal } from './EditorialMotion';

export function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => QUIZ_QUESTIONS.map(() => null)
  );
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const selectedOption = answers[currentIdx];
  const hasAnsweredCurrent = selectedOption !== null;
  const isCorrectCurrent =
    hasAnsweredCurrent && selectedOption === currentQuestion.correctIndex;

  const evaluation = useMemo(
    () =>
      evaluateQuiz(
        answers,
        QUIZ_QUESTIONS.map((q) => q.correctIndex)
      ),
    [answers]
  );

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRetake = () => {
    setAnswers(QUIZ_QUESTIONS.map(() => null));
    setCurrentIdx(0);
    setCompleted(false);
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="relative overflow-hidden py-24 lg:py-36"
    >
      <EditorialDivider label="CURATOR ASSESSMENT" />

      <div className="mx-auto max-w-4xl px-6 pt-12 lg:px-10">
        {/* Heading */}
        <div className="mb-14 text-center">
          <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.3em] uppercase text-[#9A7B2C] dark:text-[#D4AF37]">
            KNOWLEDGE CHECK · 07 QUESTIONS
          </p>
          <h2
            id="quiz-heading"
            className="font-serif text-[clamp(2.75rem,5.4vw,5rem)] leading-[0.96] font-light tracking-[-0.03em] text-[#151412] dark:text-[#F5F2EB]"
          >
            <MaskedLineReveal lines={['Test Your Knowledge', 'of the Wonders']} />
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
            {SITE_COPY.quiz.description}
          </p>
        </div>

        {/* Frosted Glass Quiz Card */}
        <div className="glass-panel overflow-hidden rounded-[28px] border border-black/10 p-6 dark:border-white/12 sm:p-12">
          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28 }}
              >
                {/* Progress Header */}
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-[#57534E] dark:text-[#A8A49C]">
                  <span className="tabular-nums">
                    Question 0{currentIdx + 1} / 0{QUIZ_QUESTIONS.length}
                  </span>
                  <span className="tabular-nums text-[#9A7B2C] dark:text-[#F3D98B]">
                    Score: {evaluation.score} / {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
                  <div
                    className="h-full bg-gradient-to-r from-[#9A7B2C] via-[#F3D98B] to-[#D4AF37] transition-all duration-300"
                    style={{
                      width: `${((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                    }}
                  />
                </div>

                {/* Question Prompt */}
                <h3 className="mt-9 font-serif text-2xl leading-snug font-normal text-[#151412] dark:text-[#F5F2EB] sm:text-3xl lg:text-[2.15rem]">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div role="radiogroup" aria-label="Answer choices" className="mt-8 space-y-3.5">
                  {currentQuestion.options.map((option, optIdx) => {
                    const isSelected = selectedOption === optIdx;
                    const isCorrectOption = optIdx === currentQuestion.correctIndex;

                    let stateStyles =
                      'border-black/12 bg-white/55 text-[#151412] hover:border-[#D4AF37]/75 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#F5F2EB] dark:hover:border-[#D4AF37]/70 dark:hover:bg-white/[0.06]';

                    if (hasAnsweredCurrent) {
                      if (isCorrectOption) {
                        stateStyles =
                          'border-emerald-600 bg-emerald-600/14 text-[#151412] dark:border-emerald-400/75 dark:bg-emerald-500/15 dark:text-[#F5F2EB]';
                      } else if (isSelected && !isCorrectOption) {
                        stateStyles =
                          'border-rose-600 bg-rose-600/14 text-[#151412] dark:border-rose-400/75 dark:bg-rose-500/15 dark:text-[#F5F2EB]';
                      } else {
                        stateStyles =
                          'border-black/8 bg-white/30 text-[#78716C] opacity-60 dark:border-white/6 dark:bg-white/[0.015] dark:text-[#8E8B84]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] disabled:cursor-default ${stateStyles}`}
                      >
                        <span className="flex items-center gap-4">
                          <span className="font-mono text-xs text-[#9A7B2C] dark:text-[#F3D98B]">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{option}</span>
                        </span>

                        {hasAnsweredCurrent && isCorrectOption && (
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Correct</span>
                          </span>
                        )}
                        {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation & Continue */}
                {hasAnsweredCurrent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 flex flex-col justify-between gap-6 border-t border-black/10 pt-7 dark:border-white/10 sm:flex-row sm:items-end"
                  >
                    <div className="max-w-xl">
                      <p
                        className={`font-mono text-[10px] font-semibold tracking-[0.24em] uppercase ${
                          isCorrectCurrent
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrectCurrent ? 'Correct Record' : 'Historical Note'}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#44403C] dark:text-[#CFCBC2]">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <MagneticButton
                      variant="gold"
                      strength={0.18}
                      onClick={handleNext}
                      className="shrink-0 px-7 py-3.5 text-xs tracking-[0.16em] uppercase"
                    >
                      <span>
                        {currentIdx + 1 < QUIZ_QUESTIONS.length
                          ? SITE_COPY.quiz.nextButton
                          : SITE_COPY.quiz.finishButton}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </MagneticButton>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="quiz-results"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#9A7B2C] shadow-[0_0_32px_rgba(212,175,55,0.28)] dark:text-[#F3D98B]">
                  <Award className="h-7 w-7" aria-hidden="true" />
                </div>

                <p className="mt-6 font-mono text-xs tracking-[0.26em] uppercase text-[#9A7B2C] tabular-nums dark:text-[#F3D98B]">
                  FINAL SCORE · {evaluation.score} / {evaluation.total} ({evaluation.percentage}%)
                </p>

                <h3 className="mt-2 font-serif text-4xl font-light tracking-[-0.02em] text-[#151412] dark:text-[#F5F2EB] sm:text-5xl">
                  {evaluation.rankTitle}
                </h3>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A49C]">
                  {evaluation.rankSummary}
                </p>

                {/* Question Recap */}
                <ol className="mt-9 space-y-3 border-y border-black/10 py-7 text-left dark:border-white/10">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const correct = answers[idx] === q.correctIndex;
                    return (
                      <li
                        key={q.id}
                        className="flex items-start justify-between gap-4 text-xs leading-relaxed text-[#44403C] dark:text-[#CFCBC2]"
                      >
                        <span>
                          <span className="mr-2 font-mono text-[#9A7B2C] dark:text-[#F3D98B]">
                            0{idx + 1}.
                          </span>
                          {q.question}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 font-semibold ${
                            correct
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-rose-700 dark:text-rose-400'
                          }`}
                        >
                          {correct ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{correct ? 'Correct' : 'Missed'}</span>
                        </span>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-9">
                  <MagneticButton
                    variant="gold"
                    strength={0.2}
                    onClick={handleRetake}
                    className="px-8 py-3.5 text-xs tracking-[0.16em] uppercase"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{SITE_COPY.quiz.retakeButton}</span>
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
