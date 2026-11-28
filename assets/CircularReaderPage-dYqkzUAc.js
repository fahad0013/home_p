import{j as e}from"./animations-CgSf0QNz.js";import{j,u as N,r as i,L as o}from"./react-core--MmWmnNl.js";import{c as v,i as w,b as k}from"./circularUtils-jJkYGABy.js";import{P as y}from"./index-BI1RxIUw.js";import{S as C}from"./SEOHead-8FEJerh9.js";import{h as c}from"./index-DnqEB7ol.js";import{a9 as S,A as b,at as T,aQ as B,m as z,z as E,a0 as L,aP as q,o as O,i as P,x as $,f as _}from"./ui-icons-drAdaUZZ.js";import"./posts-BzK5Tap3.js";import"./blogTheme-BFc0vXXB.js";import"./charts-DrXNzUIL.js";function Y(){const{slug:t}=j();N();const[d,m]=i.useState(!1),[h,g]=i.useState(null),r=t?v(t):void 0,a=t?y[t]:void 0;if(i.useEffect(()=>{t&&m(w(t)),window.scrollTo({top:0,behavior:"smooth"})},[t]),!r||!a)return e.jsxs("div",{className:"min-h-screen bg-background font-bengali text-foreground flex flex-col items-center justify-center p-6 text-center",children:[e.jsx("div",{className:"h-16 w-16 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground mb-4",children:e.jsx(S,{className:"h-8 w-8 text-amber-500"})}),e.jsx("h1",{className:"text-xl font-bold mb-2",children:"সার্কুলার পাওয়া যায়নি"}),e.jsx("p",{className:"text-sm text-muted-foreground mb-6 max-w-md",children:"অনুরোধকৃত নিয়োগ বিজ্ঞপ্তিটি খুঁজে পাওয়া যায়নি অথবা এর লিঙ্ক পরিবর্তিত হয়েছে।"}),e.jsxs(o,{to:"/circulars",className:"px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors flex items-center gap-2",children:[e.jsx(b,{className:"h-4 w-4"}),e.jsx("span",{children:"সকল বিজ্ঞপ্তিতে ফিরে যান"})]})]});const p=()=>{if(!t)return;const s=k(t);m(s),s?c.success("বিজ্ঞপ্তিটি বুকমার্কে সংরক্ষিত হয়েছে"):c.info("বিজ্ঞপ্তিটি বুকমার্ক থেকে সরানো হয়েছে")},f=async()=>{const s=window.location.href;if(navigator.share)try{await navigator.share({title:r.title,text:r.excerpt,url:s})}catch{}else await navigator.clipboard.writeText(s),c.success("লিঙ্ক কপি করা হয়েছে!")},x=r.status==="urgent",u=r.status==="closed";return e.jsxs("div",{className:"min-h-screen bg-background font-bengali text-foreground pb-24",children:[e.jsx(C,{title:r.metaTitle,description:r.metaDescription,keywords:r.keywords.join(", "),canonical:`https://www.prostutii.com/blog/${r.slug}/`}),e.jsx("style",{children:`
        .circular-reader-content {
          color: hsl(var(--foreground));
          line-height: 1.75;
          font-family: inherit;
        }
        .circular-reader-content h2 {
          font-size: 1.35rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 0.85rem;
          color: hsl(var(--foreground));
          border-left: 4px solid #10b981;
          padding-left: 0.65rem;
        }
        .circular-reader-content h3 {
          font-size: 1.15rem;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.65rem;
          color: hsl(var(--foreground));
        }
        .circular-reader-content p {
          margin-bottom: 1rem;
          color: hsl(var(--foreground) / 0.9);
          font-size: 0.95rem;
        }
        .circular-reader-content ul, .circular-reader-content ol {
          margin-bottom: 1rem;
          padding-left: 1.25rem;
        }
        .circular-reader-content li {
          margin-bottom: 0.35rem;
          font-size: 0.93rem;
        }
        .circular-reader-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 1.25rem 0;
          font-size: 0.88rem;
          display: block;
          overflow-x: auto;
          white-space: nowrap;
          border-radius: 0.5rem;
        }
        .circular-reader-content th {
          background-color: hsl(var(--muted));
          color: hsl(var(--foreground));
          font-weight: 700;
          text-align: left;
          padding: 0.75rem 1rem;
          border: 1px solid hsl(var(--border));
        }
        .circular-reader-content td {
          padding: 0.65rem 1rem;
          border: 1px solid hsl(var(--border));
          color: hsl(var(--foreground) / 0.85);
        }
        .circular-reader-content tr:nth-child(even) td {
          background-color: hsl(var(--muted) / 0.35);
        }
        .circular-reader-content a {
          color: #10b981;
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .circular-reader-content a:hover {
          color: #059669;
        }
        .circular-reader-content strong {
          color: hsl(var(--foreground));
        }
        /* Blog card & callout adaptions */
        .circular-reader-content div[style*="background"] {
          max-width: 100% !important;
          border-radius: 0.75rem !important;
        }
      `}),e.jsx("div",{className:"sticky top-0 z-30 bg-background/95 backdrop-blur-md border-b border-border",children:e.jsxs("div",{className:"max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3",children:[e.jsxs(o,{to:"/circulars",className:"inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors",children:[e.jsx(b,{className:"h-4 w-4"}),e.jsx("span",{children:"সকল বিজ্ঞপ্তি"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("button",{onClick:p,"aria-label":d?"সংরক্ষণ বাতিল করুন":"সংরক্ষণ করুন",className:`p-2 rounded-lg border transition-colors ${d?"bg-amber-500/15 border-amber-500/30 text-amber-500":"border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted"}`,children:e.jsx(T,{className:`h-4 w-4 ${d?"fill-current":""}`})}),e.jsx("button",{onClick:f,"aria-label":"শেয়ার করুন",className:"p-2 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors",children:e.jsx(B,{className:"h-4 w-4"})})]})]})}),e.jsxs("div",{className:"max-w-3xl mx-auto px-4 pt-6 space-y-6",children:[e.jsxs("div",{className:"rounded-2xl p-5 sm:p-7 bg-card border border-border/70 shadow-sm space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between gap-3 flex-wrap",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md",children:r.orgName}),e.jsx("span",{className:"text-xs text-muted-foreground",children:"•"}),e.jsx("span",{className:"text-xs text-muted-foreground",children:r.tag})]}),e.jsxs("span",{className:`text-xs font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 ${x?"bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20":u?"bg-muted text-muted-foreground border border-border":"bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"}`,children:[e.jsx("span",{className:`h-2 w-2 rounded-full ${x?"bg-red-500 animate-pulse":u?"bg-muted-foreground":"bg-emerald-500"}`}),r.statusText]})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-extrabold text-foreground leading-tight tracking-tight",children:r.title}),e.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2",children:[e.jsxs("div",{className:"p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-2.5",children:[e.jsx(z,{className:"h-4 w-4 text-amber-500 shrink-0"}),e.jsxs("div",{children:[e.jsx("p",{className:"text-[10px] text-muted-foreground font-semibold",children:"মোট পদসংখ্যা"}),e.jsx("p",{className:"text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-400",children:r.vacancies})]})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-muted/70 border border-border flex items-center gap-2.5",children:[e.jsx(E,{className:"h-4 w-4 text-emerald-500 shrink-0"}),e.jsxs("div",{children:[e.jsx("p",{className:"text-[10px] text-muted-foreground font-semibold",children:"আবেদনের শেষ তারিখ"}),e.jsx("p",{className:"text-xs sm:text-sm font-bold text-foreground",children:r.deadlineBangla})]})]}),e.jsxs("div",{className:"col-span-2 sm:col-span-1 p-3 rounded-xl bg-muted/70 border border-border flex items-center gap-2.5",children:[e.jsx(L,{className:"h-4 w-4 text-muted-foreground shrink-0"}),e.jsxs("div",{children:[e.jsx("p",{className:"text-[10px] text-muted-foreground font-semibold",children:"বিজ্ঞপ্তি প্রকাশের তারিখ"}),e.jsx("p",{className:"text-xs sm:text-sm font-semibold text-foreground",children:r.publishDate})]})]})]}),r.applicationLink&&e.jsx("div",{className:"pt-2 flex items-center gap-3",children:e.jsxs("a",{href:r.applicationLink,target:"_blank",rel:"noopener noreferrer",className:"w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-sm",children:[e.jsx("span",{children:"অফিসিয়াল পোর্টালে আবেদন করুন"}),e.jsx(q,{className:"h-3.5 w-3.5"})]})})]}),e.jsx("div",{className:"rounded-2xl p-5 sm:p-7 bg-card border border-border/70 shadow-sm circular-reader-content",children:e.jsx(a.Component,{})}),a.faq&&a.faq.length>0&&e.jsxs("div",{className:"rounded-2xl p-5 sm:p-7 bg-card border border-border/70 shadow-sm space-y-3",children:[e.jsxs("div",{className:"flex items-center gap-2 pb-2 border-b border-border",children:[e.jsx(O,{className:"h-5 w-5 text-emerald-500"}),e.jsx("h2",{className:"text-lg font-bold text-foreground",children:"সাধারণ জিজ্ঞাসাসমূহ (FAQ)"})]}),e.jsx("div",{className:"space-y-2.5 pt-2",children:a.faq.map((s,l)=>{const n=h===l;return e.jsxs("div",{className:"rounded-xl border border-border/70 overflow-hidden transition-all",children:[e.jsxs("button",{onClick:()=>g(n?null:l),className:"w-full px-4 py-3 text-left font-bold text-sm text-foreground hover:bg-muted/50 flex items-center justify-between gap-3 transition-colors",children:[e.jsx("span",{children:s.question}),e.jsx(P,{className:`h-4 w-4 shrink-0 transition-transform ${n?"rotate-180 text-emerald-500":"text-muted-foreground"}`})]}),n&&e.jsx("div",{className:"px-4 pb-3.5 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/40 bg-muted/20",dangerouslySetInnerHTML:{__html:s.answer}})]},l)})})]}),e.jsxs("div",{className:"rounded-2xl p-6 bg-gradient-to-br from-emerald-500/10 via-card to-card border border-emerald-500/30 shadow-md space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("div",{className:"h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0",children:e.jsx($,{className:"h-5 w-5"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-base sm:text-lg font-bold text-foreground",children:"আবেদন সম্পন্ন? পরীক্ষার প্রস্তুতি শুরু করুন!"}),e.jsx("p",{className:"text-xs text-muted-foreground",children:"এই পদের জন্য বিগত সালের প্রশ্ন সমাধান ও আনলিমিটেড ফ্রি মডেল টেস্ট দিন"})]})]}),e.jsxs("div",{className:"flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1",children:[e.jsxs(o,{to:r.mockTestPath,className:"flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors shadow-sm",children:[e.jsx(_,{className:"h-4 w-4"}),e.jsx("span",{children:"ফ্রি মডেল টেস্ট শুরু করুন"})]}),e.jsx(o,{to:"/dashboard/live-exam",className:"inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-card border border-border hover:bg-muted text-foreground text-sm font-semibold transition-colors",children:e.jsx("span",{children:"লাইভ পরীক্ষা দেখুন"})})]})]})]})]})}export{Y as CircularReaderPage,Y as default};
