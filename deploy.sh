#!/bin/bash
# ============================================================
#  AGRO FORTE — Deploy para GitHub
#  Usuário : angeloruth
#  Repo    : agro-forte
# ============================================================

USUARIO="angeloruth"
REPO="agro-forte"
REMOTE="https://github.com/$USUARIO/$REPO.git"

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║   Agro Forte · Deploy para GitHub Pages  ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# 1. Verificar se git está instalado
if ! command -v git &> /dev/null; then
  echo "❌ Git não encontrado. Instale em https://git-scm.com"
  exit 1
fi

# 2. Inicializar repositório (se ainda não for um)
if [ ! -d ".git" ]; then
  echo "📁 Inicializando repositório git..."
  git init
  git branch -M main
fi

# 3. Configurar remote (remove se já existir para evitar duplicata)
git remote remove origin 2>/dev/null
echo "🔗 Conectando ao GitHub..."
git remote add origin "$REMOTE"

# 4. Adicionar todos os arquivos
echo "📦 Adicionando arquivos..."
git add .

# 5. Commit inicial
echo "💾 Criando commit..."
git commit -m "feat: site agro forte sustentável — versão inicial"

# 6. Push
echo "🚀 Enviando para o GitHub..."
git push -u origin main

echo ""
echo "✅ Pronto! Acesse:"
echo "   Repositório : https://github.com/$USUARIO/$REPO"
echo "   Site (Pages): https://$USUARIO.github.io/$REPO"
echo ""
echo "⚙️  Para ativar o GitHub Pages:"
echo "   1. Abra https://github.com/$USUARIO/$REPO/settings/pages"
echo "   2. Source → Deploy from a branch"
echo "   3. Branch: main  /  Pasta: / (root)"
echo "   4. Clique em Save"
echo "   5. Aguarde ~1 minuto e acesse o link acima"
echo ""
