import {
  IArticleRepository,
  Article,
  CreateArticleInput,
  UpdateArticleInput,
  ArticleFilters,
} from '../interfaces/IArticleRepository'

/**
 * Tarea 3: Lógica de negocio de artículos.
 *
 * El constructor recibe la INTERFAZ, no la clase concreta.
 * Esto permite pasar cualquier implementación (incluyendo mocks en tests).
 */
export class ArticleService {
  constructor(private readonly repository: IArticleRepository) {}

  async getAll(filters?: ArticleFilters): Promise<Article[]> {
    // TODO: normaliza los filtros antes de pasarlos al repository
    // page mínimo 1, limit entre 1 y 100 (default 10)
    return this.repository.findAll(filters)
  }

  async getById(id: number): Promise<Article> {
    // TODO: lanza un error si no existe (puedes usar HttpError del ejercicio 04)
    throw new Error('Not implemented')
  }

  async create(input: CreateArticleInput): Promise<Article> {
    // TODO:
    // 1. Genera el slug a partir de input.title
    // 2. Crea el artículo con el repository
    throw new Error('Not implemented')
  }

  async update(id: number, data: UpdateArticleInput): Promise<Article> {
    // TODO: lanza error si no existe
    throw new Error('Not implemented')
  }

  async publish(id: number): Promise<Article> {
    // TODO: valida que el contenido tiene al menos 100 caracteres
    // Si no los tiene, lanza un error descriptivo
    throw new Error('Not implemented')
  }

  async remove(id: number): Promise<void> {
    // TODO: lanza error si no existe
    throw new Error('Not implemented')
  }
}
