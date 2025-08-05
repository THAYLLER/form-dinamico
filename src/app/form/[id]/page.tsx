'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FormRenderer } from '@/components/FormRenderer';
import { useFormStore } from '@/store/formStore';
import { Form, FormResponse } from '@/types/form';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { FormSkeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

export default function FormPage() {
  const params = useParams();
  const router = useRouter();
  const { getForm, loadForms, isLoading, error } = useFormStore();
  const [form, setForm] = useState<Form | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const loadFormData = async () => {
      await loadForms();
      const formId = params.id as string;
      const foundForm = getForm(formId);
      
      if (!foundForm) {
        router.push('/forms');
        return;
      }
      
      setForm(foundForm);
    };

    loadFormData();
  }, [params.id, getForm, router, loadForms]);

  const handleComplete = (response: FormResponse) => {
    setIsCompleted(true);
  };

  if (isLoading && !form) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" disabled>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">
                  Carregando formulário...
                </h1>
              </div>
            </div>
          </div>
        </div>
        
        <FormSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-4">
            <p className="text-red-800 mb-4">{error}</p>
            <Link href="/forms">
              <Button>Voltar aos Formulários</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-4">
            <p className="text-yellow-800 mb-4">Formulário não encontrado</p>
            <Link href="/forms">
              <Button>Voltar aos Formulários</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md mx-4">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Formulário Enviado!
          </h2>
          <p className="text-gray-600 mb-6">
            Suas respostas foram salvas com sucesso.
          </p>
          <div className="space-y-3">
            <Link href="/forms">
              <Button className="w-full">
                Ver Outros Formulários
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full">
                Voltar ao Início
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/forms">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Preenchendo Formulário
              </h1>
            </div>
          </div>
        </div>
      </div>
      
      <FormRenderer form={form} onComplete={handleComplete} />
    </div>
  );
} 