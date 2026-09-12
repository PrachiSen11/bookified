'use client'

import { voiceCategories, voiceOptions } from '@/lib/constants'

function VoiceSelector({ value, onChange, disabled }: { value: string; onChange: (value: string) => void; disabled?: boolean }) {
  return <div className="space-y-4">{(['male', 'female'] as const).map((category) => <fieldset key={category} className="space-y-2" disabled={disabled}><legend className="text-sm text-[#777]">{category === 'male' ? 'Male Voices' : 'Female Voices'}</legend><div className="voice-selector-options flex-wrap">{voiceCategories[category].map((voiceKey) => { const voice = voiceOptions[voiceKey as keyof typeof voiceOptions]; const selected = value === voiceKey; return <label key={voiceKey} className={`voice-selector-option ${selected ? 'voice-selector-option-selected' : 'voice-selector-option-default'} ${disabled ? 'voice-selector-option-disabled' : ''}`}><input type="radio" value={voiceKey} checked={selected} onChange={() => onChange(voiceKey)} className="sr-only" /><span className="flex w-full flex-col gap-1"><span className="font-medium text-[#222]">{voice.name}</span><span className="text-xs text-[#777]">{voice.description}</span></span></label> })}</div></fieldset>)}</div>
}

export default VoiceSelector