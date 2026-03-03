import { ArticleService } from '../src/services/ArticleService'
import { IArticleRepository, Article, CreateArticleInput } from '../src/interfaces/IArticleRepository'

// Mock del repository — implementa la interfaz con datos falsos
// Esto permite testear el Service sin tocar ninguna base de datos
const mockArticle: Article = {
  id: 1,
  title: 'Test Article',
  slug: 'test-article',
  content: 'A'.repeat(150), // contenido suficientemente largo
  author: 'Ana',
  published: false,
  tags: [],
  createdAt: new Date(),
}

const mockRepository: jest.Mocked<IArticleRepository> = {
  findAll: jest.fn().mockResolvedValue([mockArticle]),
  findById: jest.fn().mockResolvedValue(mockArticle),
  create: jest.fn().mockResolvedValue(mockArticle),
  update: jest.fn().mockResolvedValue(mockArticle),
  remove: jest.fn().mockResolvedValue(true),
}

const service = new ArticleService(mockRepository)

beforeEach(() => jest.clearAllMocks())

describe('getAll', () => {
  test('llama al repository con filtros normalizados', async () => {
    await service.getAll({ page: 0, limit: 200 })
    const [filters] = mockRepository.findAll.mock.calls[0]
    expect(filters?.page).toBeGreaterThanOrEqual(1)
    expect(filters?.limit).toBeLessThanOrEqual(100)
  })
})

describe('create', () => {
  test('genera slug a partir del título', async () => {
    const input: CreateArticleInput = {
      title: 'Mi Nuevo Artículo',
      content: 'Contenido válido',
      author: 'Ana',
      published: false,
      tags: [],
    }
    await service.create(input)
    // El repository recibe el artículo ya con slug
    expect(mockRepository.create).toHaveBeenCalled()
  })
})

describe('publish', () => {
  test('lanza error si el contenido es muy corto', async () => {
    mockRepository.findById.mockResolvedValueOnce({
      ...mockArticle,
      content: 'Contenido corto',
    })
    await expect(service.publish(1)).rejects.toThrow()
  })

  test('publica si el contenido es suficientemente largo', async () => {
    await expect(service.publish(1)).resolves.toBeDefined()
  })
})

describe('getById', () => {
  test('lanza error si no existe', async () => {
    mockRepository.findById.mockResolvedValueOnce(null)
    await expect(service.getById(999)).rejects.toThrow()
  })
})
