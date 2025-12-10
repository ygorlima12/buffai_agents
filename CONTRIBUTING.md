# Contribuindo para o BuffAI

Obrigado por considerar contribuir para o BuffAI! Este documento fornece diretrizes para contribuição.

## Como Contribuir

### Reportando Bugs

1. Verifique se o bug já foi reportado nas [Issues](https://github.com/yourrepo/issues)
2. Se não, crie uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Screenshots se aplicável
   - Ambiente (OS, versões, etc.)

### Sugerindo Melhorias

1. Abra uma issue descrevendo:
   - O problema que a melhoria resolve
   - Solução proposta
   - Alternativas consideradas

### Pull Requests

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Faça commit das mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## Padrões de Código

### Frontend (TypeScript/React)

- Use TypeScript para tipagem estática
- Siga as convenções do ESLint
- Componentes funcionais com hooks
- Nomeação: PascalCase para componentes, camelCase para funções

### Backend (Python)

- Siga PEP 8
- Use type hints
- Docstrings para funções públicas
- Nomeação: snake_case

### Commits

Use commits semânticos:
- `feat:` Nova feature
- `fix:` Correção de bug
- `docs:` Mudanças na documentação
- `style:` Formatação
- `refactor:` Refatoração de código
- `test:` Adição de testes
- `chore:` Manutenção

Exemplo: `feat: adiciona validação de email no formulário de signup`

## Estrutura de Testes

### Frontend
```bash
npm test
```

### Backend
```bash
pytest
```

## Código de Conduta

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Mostre empatia

## Dúvidas?

Entre em contato através das issues ou email da equipe BuffAI.

---

Obrigado por contribuir! 🎉
