# 06 — Express + TypeScript: Arquitectura con Interfaces

## Objetivo

Estructurar una API Express usando el patrón Repository → Service → Controller, todo tipado con interfaces de TypeScript. Verás cómo las interfaces permiten desacoplar capas.

## Contexto

Este es el patrón que vas a ver en casi cualquier proyecto profesional de Node con TypeScript. Cada capa tiene una responsabilidad clara y depende de abstracciones (interfaces), no de implementaciones concretas.

## El patrón

```
Request → Router → Controller → Service → Repository → Base de datos
                  (HTTP)      (lógica)   (datos)
```

- **Repository**: acceso a datos. Sabe cómo leer/escribir, no sabe de negocio.
- **Service**: lógica de negocio. Usa el repository, no sabe de HTTP.
- **Controller**: capa HTTP. Transforma req/res, delega en el service.

## Tareas

### Tarea 1 — Interfaces (`src/interfaces/IArticleRepository.ts`)
```ts
export interface IArticleRepository {
  findAll(filters?: ArticleFilters): Promise<Article[]>
  findById(id: number): Promise<Article | null>
  create(data: CreateArticleInput): Promise<Article>
  update(id: number, data: UpdateArticleInput): Promise<Article | null>
  remove(id: number): Promise<boolean>
}

export interface ArticleFilters {
  published?: boolean
  search?: string
  page?: number
  limit?: number
}
```

### Tarea 2 — Implementación en memoria (`src/repositories/InMemoryArticleRepository.ts`)
Implementa `IArticleRepository` con un array en memoria.  
El compilador garantizará que implementas todos los métodos con los tipos correctos.

### Tarea 3 — Service (`src/services/ArticleService.ts`)
```ts
export class ArticleService {
  constructor(private readonly repository: IArticleRepository) {}
  // Recibe la interfaz, no la implementación — desacoplado
}
```
El service añade lógica de negocio:
- Al crear un artículo, genera el slug automáticamente
- Al publicar, valida que tiene contenido mínimo de 100 caracteres
- Al buscar, normaliza los filtros (page mínimo 1, limit entre 1-100)

### Tarea 4 — Controller (`src/controllers/ArticleController.ts`)
```ts
export class ArticleController {
  constructor(private readonly service: ArticleService) {}

  getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => { ... }
  getOne = async (req: Request<{ id: string }>, res: Response, next: NextFunction): Promise<void> => { ... }
  // ...
}
```

### Tarea 5 — Montarlo todo (`src/app.ts`)
```ts
const repository = new InMemoryArticleRepository()
const service = new ArticleService(repository)
const controller = new ArticleController(service)
```

## Estructura esperada

```
06-ts-express-architecture/
├── src/
│   ├── interfaces/
│   │   └── IArticleRepository.ts
│   ├── repositories/
│   │   └── InMemoryArticleRepository.ts
│   ├── services/
│   │   └── ArticleService.ts
│   ├── controllers/
│   │   └── ArticleController.ts
│   ├── routes/
│   │   └── articles.ts
│   └── app.ts
├── tests/
│   ├── articleService.test.ts
│   └── articles.integration.test.ts
└── package.json
```

## Criterios de evaluación

- [ ] `ArticleService` depende de `IArticleRepository` (interfaz), no de `InMemoryArticleRepository`
- [ ] Si cambias la implementación del repository, el service y controller no cambian
- [ ] En los tests del service puedes pasar un mock que implementa `IArticleRepository`
- [ ] Los tests pasan
