'use client';

import { useRouter } from 'next/navigation';
import { FormBuilder } from '@/components/FormBuilder';
import { useFormStore } from '@/store/formStore';
import { Form } from '@/types/form';

export default function BuilderPage() {
  const router = useRouter();
  const { addForm, updateForm } = useFormStore();

  const handleSave = (form: Form) => {
    if (form.id) {
      updateForm(form.id, form);
    } else {
      addForm(form);
    }
    
    alert('Formulário salvo com sucesso!');
    router.push('/forms');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Criar Formulário</h1>
          <p className="text-gray-600">Construa seu formulário personalizado</p>
        </div>
      </div>
      
      <FormBuilder onSave={handleSave} />
    </div>
  );
} 