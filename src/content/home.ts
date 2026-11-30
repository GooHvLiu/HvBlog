import data from './home.json'

export interface HomeJob {
  title: string
  company: string
  range: string
  url: string
  html: string
}

export interface HomeFeatured {
  title: string
  cover: string
  coverAvif: string
  coverWebp: string
  coverSmallAvif: string
  coverSmallWebp: string
  coverWidth: number
  coverHeight: number
  coverSmallWidth: number
  external: string
  cta: string
  github: string
  tech: string[]
  html: string
}

export interface HomeProject {
  date: string
  title: string
  github: string
  external: string
  tech: string[]
  html: string
}

export interface HomeArchiveProject {
  date: string
  title: string
  github: string
  external: string
  tech: string[]
  company: string
  ios: string
  android: string
}

export interface HomeContent {
  jobs: HomeJob[]
  worksFeatured: HomeFeatured[]
  worksProjects: HomeProject[]
  worksArchiveProjects: HomeArchiveProject[]
  codeFeatured: HomeFeatured[]
  codeProjects: HomeProject[]
  codeArchiveProjects: HomeArchiveProject[]
}

export const homeContent = data as HomeContent
