import {
  IArticleRepository,
  Article,
  CreateArticleInput,
  UpdateArticleInput,
  ArticleFilters,
} from '../interfaces/IArticleRepository'

/**
 * Tarea 2: Implementación en memoria de IArticleRepository.
 *
 * TypeScript verificará que implementas todos los métodos
 * con las firmas correctas. Si te falta uno, error de compilación.
 */
export class InMemoryArticleRepository implements IArticleRepository {
  private articles: Article[] = []
  private nextId = 1

  async findAll(filters?: ArticleFilters): Promise<Article[]> {
    // TODO: aplica los filtros si existen (published, search, page, limit)
    return this.articles
  }

  async findById(id: number): Promise<Article | null> {
    // TODO
    return null
  }

  async create(data: CreateArticleInput): Promise<Article> {
    // TODO: asigna id autoincremental y createdAt = new Date()
    // El slug se genera en el Service, no aquí
    throw new Error('Not implemented')
  }

  async update(id: number, data: UpdateArticleInput): Promise<Article | null> {
    // TODO
    return null
  }

  async remove(id: number): Promise<boolean> {
    // TODO
    return false
  }
}
