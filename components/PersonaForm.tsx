import React from 'react';
import { PersonaData } from '../types';
import { 
  GENDER_OPTIONS, AGE_OPTIONS, SKIN_TONE_OPTIONS, 
  BODY_TYPE_OPTIONS, STYLE_OPTIONS, ENVIRONMENT_OPTIONS, 
  EXPRESSION_OPTIONS, TARGET_AUDIENCE_OPTIONS 
} from '../constants';
import { User, Palette, MapPin, Smile, Users, Type } from 'lucide-react';

interface PersonaFormProps {
  data: PersonaData;
  onChange: (field: keyof PersonaData, value: string) => void;
  disabled: boolean;
}

export const PersonaForm: React.FC<PersonaFormProps> = ({ data, onChange, disabled }) => {
  const handleChange = (field: keyof PersonaData) => (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(field, e.target.value);
  };

  const SelectField = ({ 
    label, icon: Icon, value, options, field 
  }: { 
    label: string, icon: any, value: string, options: string[], field: keyof PersonaData 
  }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-2">
        <Icon size={16} className="text-indigo-500" />
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={handleChange(field)}
          disabled={disabled}
          className="block w-full rounded-lg border-slate-300 bg-white border p-2.5 text-slate-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm disabled:bg-slate-100 disabled:text-slate-400"
        >
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <User className="text-indigo-600" />
        Configuração da Persona
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <SelectField label="Gênero" icon={User} value={data.gender} options={GENDER_OPTIONS} field="gender" />
        <SelectField label="Faixa Etária" icon={User} value={data.ageRange} options={AGE_OPTIONS} field="ageRange" />
        <SelectField label="Tom de Pele" icon={User} value={data.skinTone} options={SKIN_TONE_OPTIONS} field="skinTone" />
        <SelectField label="Tipo Físico" icon={User} value={data.bodyType} options={BODY_TYPE_OPTIONS} field="bodyType" />
        <SelectField label="Estilo Visual" icon={Palette} value={data.visualStyle} options={STYLE_OPTIONS} field="visualStyle" />
        <SelectField label="Ambiente" icon={MapPin} value={data.environment} options={ENVIRONMENT_OPTIONS} field="environment" />
        <SelectField label="Expressão Facial" icon={Smile} value={data.expression} options={EXPRESSION_OPTIONS} field="expression" />
        <SelectField label="Público-alvo" icon={Users} value={data.targetAudience} options={TARGET_AUDIENCE_OPTIONS} field="targetAudience" />
      </div>

      <div className="mt-2">
        <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-2">
          <Type size={16} className="text-indigo-500" />
          Observações Adicionais (Opcional)
        </label>
        <textarea
          rows={3}
          value={data.notes}
          onChange={handleChange('notes')}
          disabled={disabled}
          placeholder="Ex: Cabelo curto cacheado, usando óculos, iluminação de pôr do sol..."
          className="block w-full rounded-lg border-slate-300 border p-3 text-slate-900 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm disabled:bg-slate-100 resize-none"
        />
      </div>
    </div>
  );
};
