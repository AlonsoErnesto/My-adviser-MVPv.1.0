import { ArrowLeftIcon, ArrowRightIcon, X } from 'lucide-react';
import { ButtonStep } from '../components/buttonStep';

export function StepThreeSentences({ data, setForm, onNext, onBack }: any) {
  return (
    <div className="flex items-center gap-20">
      <div className="h-full">
        <ButtonStep onBack={onBack} icon={ArrowLeftIcon} />
      </div>
      <div>
        <div className="mb-6">
          <h2 className="text-4xl font-semibold">
            2. Describe quién eres (3 frases)
          </h2>
          <p className="text-md mt-1 text-gray-600">
            Cuéntanos un poco sobre ti para que otros usuarios te conozcan
            mejor.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {data.three_sentences.map((s: string, i: number) => (
            <input
              key={i}
              type="text"
              placeholder={`Frase ${i + 1}`}
              value={s}
              onChange={(e) => {
                const updated = [...data.three_sentences];
                updated[i] = e.target.value;
                setForm({ ...data, three_sentences: updated });
              }}
              className="rounded border p-2 focus:outline-none"
            />
          ))}
        </div>
      </div>
      <ButtonStep onNext={onNext} icon={ArrowRightIcon} />
    </div>
  );
}
