import type { AppLocale } from '../i18n'

// One block of a legal page. Strings may hold inline HTML (<strong>, <a>) and these
// placeholders, filled in by LegalPage: {brand} {operator} {kvk} {email} {site}.
export type LegalBlock =
  | { h: string } // section heading
  | { p: string } // paragraph
  | { ol: string[] } // list numbered a, b, c
  | { steps: string[] } // list numbered 1, 2, 3
  | { note: string } // closing remark, greyed out

export interface LegalDoc {
  title: string // page heading
  tabTitle?: string // shorter title for the browser tab, when the heading is long
  description: string // meta description
  updated?: string // "Last updated" line under the heading
  notice?: string // remark under the heading, such as which language version prevails
  blocks: LegalBlock[]
}

export type LegalDocs = Record<AppLocale, LegalDoc>
