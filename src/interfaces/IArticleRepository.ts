export interface Article {
  id: number
  title: string
  slug: string
  content: string
  author: string
  published: boolean
  tags: string[]
  createdAt: Date
}

export type CreateArticleInput = Omit<Article, 'id' | 'slug' | 'createdAt'>
export type UpdateArticleInput = Partial<Omit<Article, 'id' | 'slug' | 'createdAt'>>

export interface ArticleFilters {
  published?: boolean
  search?: string
  page?: number
  limit?: number
}

/**
 * Tarea 1: Interfaz del repositorio de artículos.
 * Define el contrato que cualquier implementación debe cumplir.
 * (Base de datos, memoria, fichero JSON... todas son intercambiables.)
 */
export interface IArticleRepository {
  findAll(filters?: ArticleFilters): Promise<Article[]>
  findById(id: number): Promise<Article | null>
  create(data: CreateArticleInput): Promise<Article>
  update(id: number, data: UpdateArticleInput): Promise<Article | null>
  remove(id: number): Promise<boolean>
}
