'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useFormStore } from '@/store/formStore';
import { Button } from '@/components/ui/button';
import { Plus, FileText, Trash2, RefreshCw } from 'lucide-react';
import { FormsListSkeleton } from '@/components/ui/skeleton';

export default function FormsPage() {
  const { 
    forms, 
    isLoading, 
    error, 
    loadForms, 
    deleteForm, 
    seedData 
  } = useFormStore();

  useEffect(() => {
    loadForms();
  }, [loadForms]);

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este formulário?')) {
      await deleteForm(id);
    }
  };

  const handleSeedData = async () => {
    if (confirm('Isso irá popular dados de exemplo. Continuar?')) {
      await seedData();
    }
  };

  if (isLoading && forms.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Formulários</h1>
                <p className="text-gray-600">Gerencie seus formulários</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Popular Dados
                </Button>
                <Button disabled>
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Formulário
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <FormsListSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Formulários</h1>
              <p className="text-gray-600">Gerencie seus formulários</p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSeedData}
                disabled={isLoading}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Popular Dados
              </Button>
              <Link href="/builder">
                <Button disabled={isLoading}>
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Formulário
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {forms.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum formulário encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              Comece criando seu primeiro formulário personalizado ou carregue dados de exemplo.
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/builder">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Criar Primeiro Formulário
                </Button>
              </Link>
              <Button variant="outline" onClick={handleSeedData} disabled={isLoading}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Carregar Exemplos
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {forms.map((form) => (
              <div key={form.id} className="bg-white rounded-lg shadow-sm border p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {form.title}
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(form.id)}
                    disabled={isLoading}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">
                  {form.questions.length} pergunta{form.questions.length !== 1 ? 's' : ''}
                </p>
                
                <div className="flex gap-2">
                  <Link href={`/form/${form.id}`} className="flex-1">
                    <Button className="w-full" variant="outline">
                      Preencher
                    </Button>
                  </Link>
                  <Link href={`/builder?edit=${form.id}`} className="flex-1">
                    <Button className="w-full" variant="outline">
                      Editar
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
} 