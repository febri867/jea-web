export default function BrandMark({light=false}:{light?:boolean}) {
  return <svg className="brand-symbol" viewBox="0 0 48 48" role="img" aria-label="Jea Karya Group symbol" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="46" height="46" rx="13" fill={light ? '#e5ecd9' : '#173b2b'}/>
    <path d="M29.8 10.5v17.1c0 6.8-3.5 10.2-9.4 10.2-3.2 0-5.8-1.1-7.8-3.4l4.1-4.2c1 1.3 2.2 1.9 3.6 1.9 2.1 0 3.3-1.4 3.3-4.2V10.5h6.2Z" fill={light ? '#173b2b' : '#f3f0e5'}/>
    <path d="M27.4 23.8 37.5 11h-7.4L19.7 24.2l10.8 13.1h7.6L27.4 23.8Z" fill={light ? '#9a794b' : '#c9a66d'}/>
    <path d="M31.7 10.9c2.9-.7 5.3-2.5 6.8-5.2.5 3.7-1.5 7.2-5.1 8.8" fill="none" stroke={light ? '#173b2b' : '#f3f0e5'} strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
}
