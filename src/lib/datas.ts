const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const uma = (d?: string | null) => { const [a, m] = (d ?? '').split('-'); return a ? (m ? `${MES[Number(m) - 1]} ${a}` : a) : '' }
export const periodo = (i: { inicio?: string | null; fim?: string | null; atual?: boolean }, curso = false) =>
  i.atual ? (curso && i.fim ? `${uma(i.inicio)} a ${uma(i.fim)} (previsão)` : `${uma(i.inicio)} até hoje`) : [uma(i.inicio), uma(i.fim)].filter(Boolean).join(' a ')
