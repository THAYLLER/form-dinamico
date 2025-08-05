'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Plus, FileText, BarChart3 } from 'lucide-react';
import { useFormStore } from '@/store/formStore';

export default function HomePage() {
  const { loadForms, loadResponses, seedData } = useFormStore();

  useEffect(() => {
    const initializeData = async () => {
      await loadForms();
      await loadResponses();
      
      const { forms, responses } = useFormStore.getState();
      if (forms.length === 0) {
        await seedData();
      }
    };

    initializeData();
  }, [loadForms, loadResponses, seedData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Formulários Dinâmicos
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crie formulários interativos com lógica condicional entre perguntas. 
            Construa, preencha e visualize respostas de forma simples e eficiente.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Criar Formulário</h3>
            <p className="text-gray-600 mb-4">
              Construa formulários personalizados com diferentes tipos de perguntas e lógica condicional.
            </p>
            <Link href="/builder">
              <Button className="w-full">
                Começar
              </Button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Preencher Formulários</h3>
            <p className="text-gray-600 mb-4">
              Acesse e preencha formulários existentes com interface intuitiva.
            </p>
            <Link href="/forms">
              <Button className="w-full">
                Ver Formulários
              </Button>
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Visualizar Respostas</h3>
            <p className="text-gray-600 mb-4">
              Analise as respostas coletadas de forma organizada e detalhada.
            </p>
            <Link href="/responses">
              <Button className="w-full">
                Ver Respostas
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-semibold mb-6">Funcionalidades</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto text-left">
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2">Tipos de Perguntas</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Texto livre</li>
                <li>• Opção única (radio)</li>
                <li>• Dropdown (select)</li>
                <li>• Múltipla escolha (checkbox)</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-4 shadow">
              <h4 className="font-semibold mb-2">Lógica Condicional</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Mostrar perguntas baseado em respostas anteriores</li>
                <li>• Formulários dinâmicos e interativos</li>
                <li>• Experiência personalizada</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              🎉 Dados de Exemplo Carregados!
            </h3>
            <p className="text-blue-700 mb-4">
              O sistema já vem com formulários de exemplo para você testar. 
              Acesse "Ver Formulários" para começar a explorar.
            </p>
            <Link href="/forms">
              <Button variant="outline" className="bg-white">
                Explorar Formulários
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
