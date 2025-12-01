import { Course, Review } from './types';

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Marketing Digital para Iniciantes',
    category: 'Marketing Digital',
    categoryColor: 'bg-primary/10',
    categoryTextColor: 'text-primary',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKAe1lGFr_ekKqY03nTyFeBbcRXX39Jj89y1yM2CN267G8BQ_5GTwN0JDg8DKjyCds8hv1mW6dd7is6INaFgaHYgYgkRW3vWKz3tUSUOuO9A9aSr3gqCz69spNHLrtsz0s8eDa8qMI1FwXbw22BNjiuLxp74LnIDajxWU3ztWO6n3uUNA8rNtyiO5c8qJ-TC1_dCsvOV4ezJYyhQp8zuSPXtgnc-CBH9SGR-xQ1Dv_NiCsEpmSdbkYg4VACNVvI8-Un-LoKLdYJRk',
    description: 'Aprenda os fundamentos para alavancar negócios online.',
    instructorName: 'Maria Silva',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPjUNCR4G25osiZm3GPLElLyCsTFMixcd9IYXCGEFUOqW8yx1hsZd8iajLntCex0EEcZDj2eioFG0HYUTBKCajArihQdE3VCjq6JsavyZKEE4hkViXG9pWjCg-hykb37HMzV1MA_LyNOFcEPkxEL435b4cRfOQ-M6lz4KHptkrAvM11bOq8y_GIta6hm_w3n72qKNwVFw7Tmh0CJV_d1XPCiz2YH4xdZoe8G7OD8lHnfcb7F7_-tOXV0qKWTIQFpx1rhITuwVHr4k',
    price: 'R$ 199,90',
    duration: '20 horas',
    progress: 100,
    status: 'Completed'
  },
  {
    id: '2',
    title: 'Introdução à Análise de Dados',
    category: 'Ciência de Dados',
    categoryColor: 'bg-green-500/10',
    categoryTextColor: 'text-green-600 dark:text-green-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB-oxA970b8tjDYLiTHmTt8bfjEryC2IT3CnHwIkdI58EUxwd_Z5C9RTtvg3Gq847-Yb8O-rQUU1QEFw-9YnYm-SfpCMH9o8N9K-2kcxLIWqi_oBJ3yD2dHZMvCFrEqooAr5dBoMLaIH19UWi0w0NDwc4U8HV8oddDWvdf9B8y0kHKgg3_MFQNxTjME3ZMPU2QPmWhqVAJxKye_NLbItawXpKepHEZxEO7yrBDG9DcUipzhIMLX4Ds4Yji50SrFQvXRbJBjE216UKg',
    description: 'Domine as ferramentas essenciais para análise e visualização.',
    instructorName: 'João Pereira',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2DGLZ5iMS_I6ODKiOPeJFJbHixBmMtUAwzPiDBFnwFWxNrNIjqsx7ptK-mjesofwFPhltTVIiybaWljMyyiBf6RKPy4rPv51P_7FnUQGR7krRvEaFPj7rpeYU449gLO_8aqL-sERs_4e9MsOn02jnai2acXrHf12eD9gg6R2PERjs5kj0xW3nfARVlowlrE6cyvAEeoyO2JAxC0uPmvPnoWY3OQPmkR00M6-OJdYqfb4w7zbGi4kHNpWIX6LBPGAq9ZEe55vITmQ',
    price: 'R$ 249,90',
    duration: '30 horas'
  },
  {
    id: '3',
    title: 'Desenvolvimento Web Completo',
    category: 'Desenvolvimento',
    categoryColor: 'bg-orange-500/10',
    categoryTextColor: 'text-orange-600 dark:text-orange-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBEZnXzPQKXG1oAKLBaEooGdlukvQnuxmNyOp-YM-btaQvvZW_OIRmXJ8EGDYrg6y1y6cDIrfaPRnwCP5T8LZvwFDcu7vDX3hSbP8IhC6zlk7wWb-t8NM_TnN1NuvRiwM0mnikAZqPIEN3qnwVPdp1SPiG9k_-d9pl3m1DVn1lhxbyRPGJLEMTwVdcRbx3t7FBL3N40qVW-PWmCO1BhFZc4eCAyyHtLyd6Amcnu1BQyPbEuBJ43D9E0RlmaQ08EroBEwtv1iDXTgN8',
    description: 'Crie sites e aplicações web do zero com HTML, CSS e JS.',
    instructorName: 'Maria Silva',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-CX-tO4lcPUA5GDJAvG8EGzmhP6qQNPQoA6TXvbuixSRvejiiHU-b-3Gy-vS0l-YHG-mXZjMcqLtYyERMPv414Ol3Q32mFqp6K2KY9kVOtXQuad_nnWCBRsFOHm2_DgtKwYqI-AftCLFBtbZGOy9TiLJynBLuFQLQ-uXg1xSQyXESK9B1k6krN6uPzg5JlJ_17bBvcvXiajSlgbNSiyKTVN2Tp0dZuOZ8w9Lgqmik5-PtxrtGQTDoGvZId72L9CBGj8RJPgF2gq8',
    price: 'R$ 299,90',
    duration: '40 horas'
  },
  {
    id: '4',
    title: 'Python para Web com Django',
    category: 'Backend',
    categoryColor: 'bg-purple-500/10',
    categoryTextColor: 'text-purple-600 dark:text-purple-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZX4nyDfOaM-65NQqrVI8oHiv1vnejFI8EJxobkUdmsvj-Q73GctPr-GjBvCXlHSig8lOOC3MF5W6AS4E1-FnZJQMj4CE3rCp2ABFwy4p2B1O-aUfkG6cRp5aHiqOSGDIw9oVWDh-1YrEY_ledZnldDPELqqEz1wFwuHCkl4MpCk0E2ocaioN3WPOf7TzFuwM_vcGUitipx1PjTLgsPAxzQe6lp11To49Sgl8qgdERGJv1kha1DTLXz1TDYUt6MkORC-HDpsjxf_M',
    description: 'Construa APIs robustas e aplicações web escaláveis.',
    instructorName: 'João Pereira',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBm9feMI6vcS2DCLUM_W0q81P-KHD2ttOeu7eoUgwC8qiExdKwvReTvrjQNX3vdqYMzXO6aKtGqAqnlpTz_EGPQIncBxtUj2wYe3ZIVFG5qmD_hkcPReRWz1ZcmEGMZdQ9RRkgt9HpphzKCUd99ykMbn8xd5XlBnHky7zyMZNn385UsDon18a_rqbi9nvwO0jnh7JDF1laYH3I3lvtCkZ9ai0IesuBgP5Atq0FVQtEudzzFxUOPX-YRFt4LzN0FNmXLfrWMo5YmEhA',
    price: 'R$ 279,90',
    duration: '35 horas'
  },
  {
    id: '5',
    title: 'UI/UX Design Essencial',
    category: 'Design',
    categoryColor: 'bg-pink-500/10',
    categoryTextColor: 'text-pink-600 dark:text-pink-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn2XFLCvhoWM7aeMpYaBBIxUcoDB1lLp4jU2PQH_b9XfTvsRiyZc83nnVI0hpLBzxEGYZC7_puYMWRuesEVcMGI4R6ItVcaos4_ROxaPtilKrF82-KtKDdKQleazFy-kXl-4RKnFd9lZXyV7E4F0nH14R2N4M5MR-EQVf5fOeBsTU_y5SlmU96G6CjlDCLGsFmqeht8O_9cpkyqkx5yThXLd09vk2jm5-mIzXrDDfbQZvTxplzxAkFq63hX_-yMy1_rolDvSMpC0o',
    description: 'Crie interfaces intuitivas e experiências de usuário memoráveis.',
    instructorName: 'Maria Silva',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVQf91HHxHXeJ8462tIbr8mVVtSqcIUexApcPDq2T26ujStZTMx1L6-zRfeH06wSEssd0gdIYpfSTkCUYqy102y8gPm89wELVSvIGGc6H3CDJsqoVjSkuM9UGrZ0Q_P9G3Z6LXiKUPpu_T-Z0sHaIxYFyggXNQTirA_jsxM1X3wa8APtDKYWPsP_6GvPRl9M-jESc0ZqSP68Iy7sytCVCzx7rwRKTcVy33NmN_wa0ep1_B0EciVkbNxLs13ncRFo_tt2HVl-LJ9Kc',
    price: 'R$ 229,90',
    duration: '25 horas'
  },
  {
    id: '6',
    title: 'Fundamentos da Fotografia Digital',
    category: 'Fotografia',
    categoryColor: 'bg-yellow-500/10',
    categoryTextColor: 'text-yellow-600 dark:text-yellow-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8ouBpj3UYfB0yrhkPMI8Mvh8PqXjT3jrMSYZJYwkTjOIKChtUcQgRMDv_bsQlYIOnFHF1hiB59G3T9-7Ev7h93HbJRkw-McIi9jioAELKgb6fHmbFnfIVDE3qlZJvuEHxgOVrhMoCmsZKToTV5njsuchhqjed8zaHs7KDBbchvZX4sXcpdADXYMo1l59HZWMnNHz9Sfgo3gudLnpj4o_GlBvtDTYsDCbpcS7h3iQ3nLsB13APMdS9bPUN5qkJaVnh4LMVaN5eyCo',
    description: 'Domine sua câmera e tire fotos incríveis.',
    instructorName: 'Carlos Silva',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUQghtFghV7y2fQOxC7ip9rf4qTdJOmHD-ghlf77xd0irYl-htHJL4SmYB5LhDzqgecQpuKIY8ka5AaAkoJ6S6RwDm8JPDJMCL34H_yVdq7P23c4S9cTykrK1zicguUwrYWLMYr7auMkaVKjgvSRCCtvyDWhBFh3dfkoKqYfUmbKxi0Lfte1QSThEn_crxacARifKi0FXtjf2dA5_XvcXyQ_CsPpQnO69wa4g09biWTR6UBrPmfu9Lq0M2uVwurFXvnw_BFdEr4nM',
    progress: 30,
    status: 'In Progress'
  },
   {
    id: '7',
    title: 'Gestão de Projetos Ágeis',
    category: 'Negócios',
    categoryColor: 'bg-indigo-500/10',
    categoryTextColor: 'text-indigo-600 dark:text-indigo-400',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwL7_D5Ygq0uXkyFY-D4TBUkM5a2SRuDRJLL2I4W10X_vl4V_82-dS-aQbrCb4pR0L5RLD0T8W5u7nVvDcblRJn_kiD2kVpaTuw7QertU5VSb_5_LKpbm2HbNRlSo0qaaxQCz5JUw43qWZ6QjLsiwFf9Qoi0vbJhKgQUqzTD9Jt-drEoIbJ8hGqSHCGJEZcFT_i2Tuq6RWl9ZbPLX2mh3n8my2g10Ucqbk-TJG8RBUGN4BRvRyucRO9Mb2Yh4ZoRW6z4IcciliyAI',
    description: 'Aprenda Scrum e Kanban para otimizar o fluxo de trabalho.',
    instructorName: 'João Pereira',
    instructorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqd6LY0ncLScwC1tdGlW2rQ0T0aispDPgJAFOHsuZ9BYcSjxvpjcgqwr590ycpquOO7vcWFWBJIpftcCyX2s_fY22QsXgjWLyilj1QGGrSjyX6Vr5qR6draMb3fF2qXe5_yIZY-bMPqWWP4B-Q760y7thze7uL2994ZQhTyi9gCTJH_9ZgCTACBqD2RoeC5JNDEL4T12mLXlddX6Tl0vt7Ywf9VN-Vtys55B7Y7IO7cdya7vm7AZMdWQhnEMbqhYuPoTCd-04TD1U',
    price: 'R$ 219,90',
    duration: '15 horas'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Ana Paula',
    rating: 5,
    comment: '"Didática incrível! Finalmente consegui entender conceitos que pareciam impossíveis. Recomendo fortemente."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1uc-U80opR-TtaDi1lQ3gOP3frP-AiBQJTcyLw9hKFm4aPHtqNRcHybIqKiGsu1Pdz42IWz9LQJuJYGTP5A3UeeBNg3zGNAdJZSvcyU7gQ8FNFU1y_sueQu1RmmV3BXLiIat0muxnVFRTeBGS2TqPDDEGYvC_lPlgkC1Hcn-rETelyIVnJBxyUwbMtB2v5LRQCU3E1JD95djUxnStKA1F0nltcZfPgzmYB2fCCE8KW0DZsPL2zh4o4lDhC6keBnC_n1b7XAZ79qo'
  },
  {
    id: '2',
    name: 'João V.',
    rating: 4.5,
    comment: '"Muito conteúdo de qualidade e o instrutor é excelente. Alguns exemplos poderiam ser mais detalhados, mas no geral é ótimo."',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC-OBCz8cTRxE04g7B4EIOL0QIFqJD86i6RJrMBoiXk1WgHqvCwp9a24M5MCVrc67Iy0XarLrgQtSpKDEEqMGzp51LST_6AUCJ_-udkfevCGSKtYuMnI54hVhRBZ-ptkC619VuDbexrI-2YPccmMtSig3v7mHoM4KzftzH0uu3_5OP8Us5n18IaftHkdHg2a_0RHXLtJ8iryMVOn8eYTQG2wNNyV-j00VzvuEPoQJiE1_s1bQuFehqWXCjW2b2yKi7gyNIeptcdEE'
  }
];