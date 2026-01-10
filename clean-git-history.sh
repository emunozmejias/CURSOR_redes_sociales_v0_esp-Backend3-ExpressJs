#!/bin/bash

# Script para limpiar el historial de Git de archivos grandes (node_modules)
# ⚠️  ADVERTENCIA: Este script reescribirá el historial de Git
# ⚠️  Necesitarás hacer force push después de ejecutarlo

set -e

echo "🧹 Limpiando historial de Git de archivos grandes..."
echo ""
echo "⚠️  ADVERTENCIA: Este script reescribirá el historial de Git"
echo "⚠️  Si ya hiciste push al repositorio remoto, necesitarás hacer force push"
echo ""
read -p "¿Continuar? (s/N): " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Ss]$ ]]; then
    echo "Operación cancelada"
    exit 1
fi

# Verificar si git-filter-repo está disponible
if command -v git-filter-repo &> /dev/null; then
    echo "✅ Usando git-filter-repo..."
    git filter-repo --path-glob '**/node_modules' --invert-paths --force
elif command -v git-filter-branch &> /dev/null; then
    echo "✅ Usando git-filter-branch..."
    git filter-branch --force --index-filter \
        "git rm -rf --cached --ignore-unmatch **/node_modules" \
        --prune-empty --tag-name-filter cat -- --all
else
    echo "❌ Error: Necesitas instalar git-filter-repo o git-filter-branch"
    echo ""
    echo "Para instalar git-filter-repo:"
    echo "  brew install git-filter-repo  # macOS"
    echo "  pip install git-filter-repo   # Linux"
    echo ""
    echo "O usar git-filter-branch (incluido con Git)"
    exit 1
fi

echo ""
echo "✅ Historial limpiado"
echo ""
echo "📝 Próximos pasos:"
echo "1. Verifica los cambios: git log --oneline"
echo "2. Si todo está bien, haz force push:"
echo "   git push origin --force --all"
echo "   git push origin --force --tags"
echo ""
echo "⚠️  Nota: Si trabajas en equipo, coordina el force push"
