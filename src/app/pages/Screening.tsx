import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  HandPlatter,
  HeartPulse,
  Moon,
  Pill,
  ShieldCheck,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getLocalDateKey } from "../utils/date";
import { getScreeningRisk } from "../utils/screening";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { Progress } from "../components/ui/progress";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";

interface Question {
  id: number;
  category: string;
  text: string;
  icon: LucideIcon;
  options: { value: string; label: string; detail: string }[];
}

const frequencyOptions = [
  { value: "0", label: "Tidak pernah", detail: "Tidak terjadi dalam 4 minggu terakhir" },
  { value: "1", label: "Jarang", detail: "Sekitar 1–2 kali dalam sebulan" },
  { value: "2", label: "Kadang", detail: "Sekitar 1–2 kali dalam seminggu" },
  { value: "3", label: "Sering", detail: "Sekitar 3–4 kali dalam seminggu" },
  { value: "4", label: "Sangat sering", detail: "Terjadi hampir setiap hari" },
];

const questions: Question[] = [
  {
    id: 1,
    category: "Gejala utama",
    text: "Apakah Anda merasakan nyeri ulu hati atau rasa panas di dada?",
    icon: HeartPulse,
    options: frequencyOptions,
  },
  {
    id: 2,
    category: "Refluks",
    text: "Apakah Anda mengalami regurgitasi (makanan/asam naik ke tenggorokan)?",
    icon: Waves,
    options: frequencyOptions,
  },
  {
    id: 3,
    category: "Kualitas tidur",
    text: "Apakah Anda mengalami kesulitan tidur karena nyeri dada atau rasa panas?",
    icon: Moon,
    options: frequencyOptions,
  },
  {
    id: 4,
    category: "Pencernaan",
    text: "Apakah Anda mengalami mual atau rasa tidak nyaman di perut?",
    icon: Activity,
    options: frequencyOptions,
  },
  {
    id: 5,
    category: "Menelan",
    text: "Apakah Anda mengalami kesulitan menelan makanan atau minuman?",
    icon: HandPlatter,
    options: frequencyOptions,
  },
  {
    id: 6,
    category: "Penggunaan obat",
    text: "Apakah Anda perlu mengonsumsi obat tambahan untuk mengatasi keluhan ini?",
    icon: Pill,
    options: frequencyOptions,
  },
];

export function Screening() {
  const navigate = useNavigate();
  const { addScreeningResult } = useAuth();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const currentQuestion = questions[currentQuestionIndex];
  const CurrentQuestionIcon = currentQuestion.icon;
  const selectedAnswer = answers[currentQuestion.id] || "";
  const answeredCount = Object.keys(answers).length;
  const isFormComplete = answeredCount === questions.length;
  const completionPercentage = Math.round((answeredCount / questions.length) * 100);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormComplete || isSubmitting) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      const totalScore = questions.reduce(
        (sum, question) => sum + parseInt(answers[question.id]),
        0,
      );

      const risk = getScreeningRisk(totalScore);
      const date = getLocalDateKey();

      const result = await addScreeningResult({
        date,
        score: totalScore,
        answers: questions.map((question) => parseInt(answers[question.id])),
        risk,
      });

      if (!result.success) {
        setSubmitError(result.error || "Gagal menyimpan hasil skrining ke database");
        return;
      }

      navigate("/screening/result", { state: { score: totalScore, date } });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (!selectedAnswer) return;
    setCurrentQuestionIndex((current) => Math.min(current + 1, questions.length - 1));
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-accent/70 via-background to-background pb-8">
      <div className="rounded-b-3xl bg-gradient-to-br from-primary to-secondary px-6 pb-16 pt-12 shadow-lg">
        <div className="mx-auto max-w-lg">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="-ml-3 mb-4 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <ChevronLeft />
            Kembali
          </Button>

          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge className="mb-3 border-primary-foreground/20 bg-primary-foreground/15 text-primary-foreground">
                <ClipboardCheck />
                Skrining mandiri
              </Badge>
              <p className="text-2xl font-semibold text-primary-foreground">
                Skrining GERD-Q
              </p>
              <p className="mt-1 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                Jawab sesuai kondisi Anda selama empat minggu terakhir.
              </p>
            </div>
            <div className="hidden size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/15 text-primary-foreground backdrop-blur-sm sm:flex">
              <ShieldCheck className="size-7" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-10 max-w-lg px-6">
        <Card className="gap-0 overflow-hidden border-border/60 shadow-xl">
          <CardHeader className="border-b border-border/60 bg-card p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Langkah {currentQuestionIndex + 1} dari {questions.length}
                </p>
                <CardTitle className="mt-1">Progres skrining</CardTitle>
              </div>
              <Badge variant={isFormComplete ? "secondary" : "outline"}>
                {answeredCount}/{questions.length} terjawab
              </Badge>
            </div>
            <Progress value={completionPercentage} className="mt-4" />
            <div className="mt-4 flex items-center justify-between gap-2">
              {questions.map((question, index) => {
                const isCurrent = index === currentQuestionIndex;
                const isAnswered = Boolean(answers[question.id]);
                return (
                  <Button
                    key={question.id}
                    type="button"
                    variant={isAnswered ? "default" : "outline"}
                    size="icon"
                    onClick={() => setCurrentQuestionIndex(index)}
                    aria-label={`Buka pertanyaan ${index + 1}`}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`size-8 rounded-full ${
                      isCurrent ? "ring-2 ring-ring ring-offset-2" : ""
                    }`}
                  >
                    {index + 1}
                  </Button>
                );
              })}
            </div>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="p-5">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                  <CurrentQuestionIcon className="size-6" />
                </div>
                <div>
                  <Badge variant="outline" className="mb-2">
                    {currentQuestion.category}
                  </Badge>
                  <p className="text-base font-medium leading-relaxed text-card-foreground">
                    {currentQuestion.text}
                  </p>
                </div>
              </div>

              <RadioGroup
                value={selectedAnswer}
                onValueChange={(value) =>
                  setAnswers((current) => ({ ...current, [currentQuestion.id]: value }))
                }
                aria-label={`Jawaban pertanyaan ${currentQuestionIndex + 1}`}
                className="gap-3"
              >
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedAnswer === option.value;
                  return (
                    <Label
                      key={option.value}
                      htmlFor={`question-${currentQuestion.id}-option-${option.value}`}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-all ${
                        isSelected
                          ? "border-primary bg-accent shadow-sm"
                          : "border-border/70 bg-card hover:border-primary/40 hover:bg-muted/40"
                      }`}
                    >
                      <RadioGroupItem
                        id={`question-${currentQuestion.id}-option-${option.value}`}
                        value={option.value}
                        className="size-5"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-card-foreground">
                          {option.label}
                        </p>
                        <p className="mt-1 text-xs font-normal text-muted-foreground">
                          {option.detail}
                        </p>
                      </div>
                      {isSelected && (
                        <CircleCheck
                          className="size-6 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                      )}
                    </Label>
                  );
                })}
              </RadioGroup>
            </CardContent>

            <div className="border-t border-border/60 bg-muted/30 p-5">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                >
                  <ChevronLeft />
                  Sebelumnya
                </Button>

                {currentQuestionIndex < questions.length - 1 ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!selectedAnswer}
                  >
                    Berikutnya
                    <ChevronRight />
                  </Button>
                ) : (
                  <Button type="submit" disabled={!isFormComplete || isSubmitting}>
                    <ClipboardCheck />
                    {isSubmitting ? "Menyimpan..." : "Lihat hasil"}
                  </Button>
                )}
              </div>

              {submitError && (
                <p className="mt-3 text-center text-xs text-destructive">
                  {submitError}
                </p>
              )}

              {!selectedAnswer && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Pilih satu jawaban untuk melanjutkan.
                </p>
              )}
              {selectedAnswer && !isFormComplete && currentQuestionIndex === questions.length - 1 && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Masih ada {questions.length - answeredCount} pertanyaan yang belum dijawab.
                </p>
              )}
              {isFormComplete && (
                <p className="mt-3 text-center text-xs text-secondary">
                  Semua jawaban lengkap. Hasil siap dihitung.
                </p>
              )}
            </div>
          </form>
        </Card>

        <Card className="mt-5 border-0 bg-accent/60 shadow-none">
          <CardContent className="flex items-start gap-3 p-4">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Hasil skrining bersifat indikatif dan tidak menggantikan diagnosis tenaga kesehatan.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
