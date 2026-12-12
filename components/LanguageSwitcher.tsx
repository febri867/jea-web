'use client';
import {usePathname} from 'next/navigation';
import {Globe2} from 'lucide-react';
import {localeNames,localeMarkets,locales,type Locale} from '@/lib/content';
export default function LanguageSwitcher({locale}:{locale:Locale}){const pathname=usePathname();return <div className="language"><Globe2 size={15}/><select aria-label={`Select language. Current market: ${localeMarkets[locale]}`} value={locale} onChange={e=>{const next=e.target.value;const rest=pathname.replace(/^\/(en|hi|ur|bn|ne|vi|zh|fil|ja|id|ar)(?=\/|$)/,'');window.location.href=`/${next}${rest}`}}>{locales.map(l=><option key={l} value={l}>{localeNames[l]}</option>)}</select></div>}
