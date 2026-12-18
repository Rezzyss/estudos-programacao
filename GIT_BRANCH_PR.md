# Git: uma branch por demanda, commit, push e PR

Cada demanda (uma funcionalidade nova, uma correção) ganha **sua própria branch**.
Quando a demanda termina, ela vira um PR para a `main`. Na próxima demanda, você cria outra branch.

## Nome da branch

Use `tipo/descricao-curta`, em minúsculas e com hífens:

- `feature/login-usuario`: funcionalidade nova
- `fix/erro-envio-mensagem`: correção de bug

Nos exemplos abaixo, troque `feature/minha-demanda` pelo nome da sua demanda (ex: feature/criar-setor).

## 1. Criar a branch e trocar para ela

### Criar (uma vez por demanda)

Comece sempre a partir da `main` atualizada:

```bash
git checkout main
git pull
git checkout -b feature/minha-demanda
```

`git checkout -b feature/minha-demanda` cria a branch **e** já troca para ela.
Ela nasce como uma cópia da branch em que você estava (a `main`).

### Trocar de branch (no dia a dia)

Depois que a branch existe, não use mais o `-b`. Para ir para ela:

```bash
git checkout feature/minha-demanda
```

Para voltar para a `main` (quando quiser, não é um passo):

```bash
git checkout main
```

Ao trocar de branch, os arquivos da pasta mudam para a versão daquela branch.

### Ver em qual branch você está

```bash
git branch
```

A branch atual aparece com `*`. Confira sempre antes de commitar: o trabalho deve ir na branch da demanda, não na `main`.

### Erros comuns

- **`fatal: a branch named '...' already exists`**: a branch já foi criada. Use `git checkout` sem o `-b`.
- **Não deixa trocar de branch por causa de alterações não salvas**: faça o commit antes (passo 2) e depois troque.

## 2. Commitar

```bash
git status
git add .
git commit -m "descrição curta do que foi feito"
```

## 3. Dar push

Na primeira vez em cada branch:

```bash
git push -u origin feature/minha-demanda
```

Das próximas vezes, na mesma branch:

```bash
git push
```

## 4. Abrir o Pull Request

1. Abra o repositório no GitHub.
2. Clique em **Compare & pull request**, no aviso amarelo que aparece no topo.
3. Confira se está **base: `main`** ← **compare: `feature/minha-demanda`**.
4. Escreva um título e uma descrição.
5. Clique em **Create pull request**.

## 5. Depois do merge

Volte para a `main`, atualize e apague a branch que já foi usada:

```bash
git checkout main
git pull
git branch -d feature/minha-demanda
```

Para a próxima demanda, volte ao passo 1 com um nome novo.

## Importante: não envie a pasta `node_modules`

Antes do primeiro commit, crie um arquivo `.gitignore` na raiz do projeto com esta linha:

```
node_modules/
```

Como ela já foi commitada antes, rode também:

```bash
git rm -r --cached node_modules
git commit -m "remove node_modules do repositório"
```
