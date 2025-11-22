# fin-core

SDK TypeScript gerado automaticamente a partir do Swagger/OpenAPI, contendo DTOs, Schemas Zod, APIs e Services para uso em aplicativos React/Next.js.

## Instalação

### Como pacote local

```bash
npm install ../path/to/fin-core
# ou
yarn add ../path/to/fin-core
# ou
pnpm add ../path/to/fin-core
```

### Como link simbólico (desenvolvimento)

```bash
cd fin-core
npm link

cd ../seu-projeto
npm link fin-core
```

## Uso

### Configuração básica

```typescript
import { createApiClients, HttpClient } from 'fin-core';

// Opção 1: Usar a factory createApiClients (recomendado)
const clients = createApiClients('https://api.exemplo.com', {
  getToken: async () => localStorage.getItem('token'),
  refreshToken: async () => {
    // Lógica de refresh do token
    return newToken;
  }
});

// Agora você tem acesso a todos os serviços
await clients.AuthService.login({ email: 'user@example.com', password: '123' });
await clients.TransactionsService.getTransactions();
```

### Uso de serviços individuais

```typescript
import { AuthService } from 'fin-core';
import { HttpClient } from 'fin-core/http';

const http = new HttpClient('https://api.exemplo.com');
const authService = new AuthService(http);

const result = await authService.login({
  email: 'user@example.com',
  password: 'password123'
});
```

### Uso de schemas Zod para validação

```typescript
import { LoginUserDtoSchema } from 'fin-core/schemas';

const loginData = {
  email: 'user@example.com',
  password: 'pass123'
};

// Validar dados com Zod
const validated = LoginUserDtoSchema.parse(loginData);
```

### Importações modulares

O pacote suporta importações modulares para reduzir o tamanho do bundle:

```typescript
// Importar apenas schemas
import { LoginUserDtoSchema } from 'fin-core/schemas';

// Importar apenas DTOs
import type { LoginUserDto } from 'fin-core/dto';

// Importar apenas APIs
import { AuthApi } from 'fin-core/api';

// Importar apenas Services
import { AuthService } from 'fin-core/services';

// Importar HttpClient
import { HttpClient } from 'fin-core/http';
```

## Estrutura do Pacote

```
fin-core/
├── dist/              # Código compilado
│   ├── schemas/       # Schemas Zod para validação
│   ├── dto/           # TypeScript interfaces/types
│   ├── api/           # Classes API (camada HTTP)
│   ├── services/      # Services (camada de lógica)
│   └── http/          # HttpClient e utilitários
├── src/               # Código fonte TypeScript
└── package.json
```

## API Reference

### HttpClient

Cliente HTTP customizável com suporte a:
- Interceptors de request/response/error
- Retry automático
- Token provider para autenticação
- Refresh token automático

```typescript
const http = new HttpClient('https://api.exemplo.com', {
  getToken: async () => localStorage.getItem('token'),
  refreshToken: async () => {
    // Lógica de refresh
  }
});

// Adicionar interceptor
http.addInterceptor({
  request: async (config) => {
    console.log('Request:', config);
    return config;
  },
  response: async (response) => {
    console.log('Response:', response);
    return response;
  },
  error: async (error) => {
    console.error('Error:', error);
    throw error;
  }
});

// Fazer requests
await http.get('/endpoint');
await http.post('/endpoint', { data: 'value' });
```

### Services disponíveis

Após criar os clients com `createApiClients`, você terá acesso a:

- `ApiService`
- `AuthService`
- `BankAccountsService`
- `BudgetsService`
- `CategoriesService`
- `HealthService`
- `ImportsService`
- `InstallmentsService`
- `ProjectsService`
- `ProjectUsersService`
- `RecurringTransactionsService`
- `TransactionsService`
- `TransactionTypesService`

## Desenvolvimento

### Build

```bash
npm run build
```

### Gerar código a partir do Swagger

```bash
npm run generate
```

### Testes

```bash
npm test
```

## TypeScript

O pacote inclui definições de tipos TypeScript completas. O IntelliSense funcionará automaticamente em editores compatíveis.

## Licença

Defina sua licença aqui.
