import {notFound} from 'next/navigation';
import {locales,type Locale} from '@/lib/content';
import {Header,Footer} from '@/components/Site';
export function generateStaticParams(){return locales.map(locale=>({locale}))}
export default async function LocaleLayout({children,params}:{children:React.ReactNode,params:Promise<{locale:string}>}){const {locale}=await params;if(!locales.includes(locale as Locale))notFound();const rtl = locale === 'ar' || locale === 'ur';return <div lang={locale} dir={rtl?'rtl':'ltr'} className={rtl?'rtl':''}><Header locale={locale as Locale}/>{children}<Footer locale={locale as Locale}/></div>}
