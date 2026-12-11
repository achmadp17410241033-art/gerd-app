import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, ClipboardList } from "lucide-react";
import BottomNav from "../BottomNav";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";

interface Question {
  id: number;
  question: string;
  options: { value: string; label: string }[];
}

export default function ScreeningForm() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});

  const questions: Question[] = [
    {
      id: 1,
      question: "Seberapa sering Anda merasakan nyeri ulu hati (heartburn)?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang (1-2 hari/minggu)" },
        { value: "2", label: "Sering (3-4 hari/minggu)" },
        { value: "3", label: "Sangat sering (5-7 hari/minggu)" },
      ],
    },
    {
      id: 2,
      question: "Apakah Anda mengalami regurgitasi (asam lambung naik ke tenggorokan)?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang" },
        { value: "2", label: "Sering" },
        { value: "3", label: "Sangat sering" },
      ],
    },
    {
      id: 3,
      question: "Apakah gejala tersebut mengganggu tidur Anda?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang" },
        { value: "2", label: "Sering" },
        { value: "3", label: "Sangat sering" },
      ],
    },
    {
      id: 4,
      question: "Seberapa sering Anda merasa mual?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang" },
        { value: "2", label: "Sering" },
        { value: "3", label: "Sangat sering" },
      ],
    },
    {
      id: 5,
      question: "Apakah Anda merasakan nyeri dada yang tidak berhubungan dengan jantung?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang" },
        { value: "2", label: "Sering" },
        { value: "3", label: "Sangat sering" },
      ],
    },
    {
      id: 6,
      question: "Seberapa sering Anda merasa kesulitan menelan?",
      options: [
        { value: "0", label: "Tidak pernah" },
        { value: "1", label: "Kadang-kadang" },
        { value: "2", label: "Sering" },
        { value: "3", label: "Sangat sering" },
      ],
    },
  ];

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate total score
    const totalScore = Object.values(answers).reduce((sum, val) => sum + parseInt(val), 0);
    
    // Navigate to result page with score
    navigate("/patient/screening/result", { state: { score: totalScore } });
  };

  const isFormComplete = questions.length === Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-emerald-600 text-white px-6 py-4 shadow-lg">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-4">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center">
            <ClipboardList className="mr-3" size={28} />
            <div>
              <h1 className="text-xl">Skrining GERD-Q</h1>
              <p className="text-sm opacity-90">Kuesioner Deteksi Dini GERD</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 py-6">
        <Card className="shadow-lg border-0 mb-6">
          <CardHeader>
            <CardTitle className="text-lg">Instruksi</CardTitle>
            <CardDescription>
              Jawab semua pertanyaan berikut dengan jujur sesuai kondisi Anda dalam 7 hari terakhir.
            </CardDescription>
          </CardHeader>
        </Card>

        <form onSubmit={handleSubmit} className="space-y-4">
          {questions.map((q, index) => (
            <Card key={q.id} className="shadow border-0">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-cyan-100 text-cyan-600 text-sm mr-2">
                    {index + 1}
                  </span>
                  {q.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={answers[q.id] || ""}
                  onValueChange={(value) => handleAnswerChange(q.id, value)}
                >
                  <div className="space-y-3">
                    {q.options.map((option) => (
                      <div key={option.value} className="flex items-center space-x-3">
                        <RadioGroupItem value={option.value} id={`q${q.id}-${option.value}`} />
                        <Label
                          htmlFor={`q${q.id}-${option.value}`}
                          className="flex-1 cursor-pointer text-sm"
                        >
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          ))}

          {/* Submit Button */}
          <div className="pt-4">
            <Button
              type="submit"
              disabled={!isFormComplete}
              className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-700 hover:to-emerald-700 text-white py-6 disabled:opacity-50"
            >
              {isFormComplete ? "Lihat Hasil Skrining" : `Jawab Semua Pertanyaan (${Object.keys(answers).length}/${questions.length})`}
            </Button>
          </div>
        </form>
      </div>

      <BottomNav userType="patient" />
    </div>
  );
}
