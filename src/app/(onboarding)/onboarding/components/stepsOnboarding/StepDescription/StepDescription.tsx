import Image from 'next/image';
import { ButtonStep } from '../components/buttonStep';
import { ArrowRightIcon } from 'lucide-react';

export function StepDescription({ data, setForm, onNext }: any) {
  return (
    <div className="flex gap-10">
      <Image
        src="/images/onboarding/complete-date.svg"
        alt="img-name"
        className="max-lg:hidden"
        width={400}
        height={200}
      />
      <div className="flex w-full flex-col justify-center space-y-4">
        <div className="mb-6">
          <h2 className="text-4xl font-semibold">1. Descripción breve</h2>
          <p className="text-md mt-1 text-gray-600">
            Cuéntanos un poco sobre ti para que otros usuarios te conozcan
            mejor.
          </p>
        </div>
        <div className="flex gap-3 max-[550px]:flex-col">
          <textarea
            rows={2}
            placeholder="Cuenta algo sobre ti..."
            value={data.description}
            onChange={(e) => setForm({ ...data, description: e.target.value })}
            className="focus:outline-none flex-1 resize-none rounded-xl border-1 border-blue-300 p-2 px-4"
            maxLength={120}
            onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()}
            onPaste={(e) => {
              e.preventDefault();
              const text = e.clipboardData.getData('text/plain').replace(/\n/g, ' ');
              document.execCommand('insertText', false, text);
            }}
          />
          <ButtonStep
            onNext={onNext}
            icon={ArrowRightIcon}
            disabled={data.description.length === 0}
          />
        </div>
      </div>
    </div>
  );
}
