'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import {
  StepDescription,
  StepListLikes,
  StepPhotos,
  StepSelectTypeUser,
  StepStudentOrAsesorDetails
} from '../stepsOnboarding';
import { Persona, Role } from '@/generated/prisma';
import { useUser } from '@clerk/nextjs';

type PersonaForm = Omit<
  Persona,
  'id' | 'clerk_id' | 'createdAt' | 'updatedAt' | 'onboardingComplete' | 'posts'
>;

const initValueUser: PersonaForm = {
  name: '',
  lastName: '',
  gender: '',
  TypeUser: Role.STUDENT,
  three_sentences: ['', '', ''],
  description: '',
  list_likes: [],
  photos: [],
  department: '',
  email: '',
  year_old: 0,
};

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initValueUser);
  const { user } = useUser();
  const mutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,   // <-- lo envías explícito
          ...form,
        }),
      });
      if (!res.ok) throw new Error('Errocr al guardar datos');
      return res.json();
    },
    onSuccess: () => {
      window.location.href = '/dashboard';
    },
  });

  const steps = [
    <StepSelectTypeUser
      key="typeuser"
      data={form}
      setForm={setForm}
      onNext={() => setStep(1)}
    />,
    <StepDescription
      key="desc"
      data={form}
      setForm={setForm}
      onNext={() => setStep(2)}
      onBack={() => setStep((prev) => prev - 1)}
    />,

    <StepStudentOrAsesorDetails
      key="three"
      data={form}
      setForm={setForm}
      onNext={() => setStep(3)}
      onBack={() => setStep((prev) => prev - 1)}
    />,
    <StepPhotos
      key="photos"
      data={form}
      setForm={setForm}
      onNext={() => setStep(4)}
      onBack={() => setStep((prev) => prev - 1)}
    />,
    <StepListLikes
      key="likes"
      data={form}
      setForm={setForm}
      onBack={() => setStep((prev) => prev - 1)}
      onFinish={() => mutation.mutate()}
    />,
  ];

  return (
    <div className="flex h-screen items-center p-4 max-sm:p-0">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="w-[1200px] rounded-2xl p-8 max-lg:w-10/12 max-md:w-11/12 max-sm:w-12/12"
        >
          {steps[step]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
