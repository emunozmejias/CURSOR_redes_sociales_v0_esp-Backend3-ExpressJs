#!/bin/bash

# Script helper para Docker Compose - SocialApp
# Uso: ./docker.sh [comando]

set -e

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Función para mostrar ayuda
show_help() {
    echo "🐳 Docker Compose Helper - SocialApp"
    echo ""
    echo "Uso: ./docker.sh [comando]"
    echo ""
    echo "Comandos disponibles:"
    echo "  build       - Construir todas las imágenes"
    echo "  up          - Iniciar todos los servicios"
    echo "  down        - Detener todos los servicios"
    echo "  restart     - Reiniciar todos los servicios"
    echo "  logs        - Ver logs de todos los servicios"
    echo "  ps          - Ver estado de los servicios"
    echo "  clean       - Limpiar contenedores y volúmenes"
    echo "  rebuild     - Reconstruir todo desde cero"
    echo "  health      - Verificar health checks"
    echo "  shell [svc] - Abrir shell en un servicio"
    echo "  clean-docker - Limpiar Docker para liberar espacio"
    echo ""
    echo "Ejemplos:"
    echo "  ./docker.sh build"
    echo "  ./docker.sh up"
    echo "  ./docker.sh logs gateway"
    echo "  ./docker.sh shell auth-service"
}

# Verificar que Docker esté corriendo
check_docker() {
    if ! docker info > /dev/null 2>&1; then
        echo -e "${RED}❌ Error: Docker no está corriendo${NC}"
        echo "Por favor inicia Docker Desktop y vuelve a intentar"
        exit 1
    fi
}

# Verificar que existe .env
check_env() {
    if [ ! -f .env ]; then
        echo -e "${YELLOW}⚠️  Advertencia: No se encontró archivo .env${NC}"
        echo "Crea un archivo .env basado en .env.docker.example"
        read -p "¿Continuar de todos modos? (y/n) " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            exit 1
        fi
    fi
}

# Comando build
cmd_build() {
    echo -e "${GREEN}🔨 Construyendo imágenes...${NC}"
    docker compose build
    echo -e "${GREEN}✅ Construcción completada${NC}"
}

# Comando up
cmd_up() {
    echo -e "${GREEN}🚀 Iniciando servicios...${NC}"
    docker compose up -d
    echo -e "${GREEN}✅ Servicios iniciados${NC}"
    echo ""
    echo "Servicios disponibles en:"
    echo "  Frontend:  http://localhost:3000"
    echo "  Gateway:   http://localhost:3001"
    echo "  Auth:      http://localhost:3002"
    echo "  Posts:     http://localhost:3003"
    echo "  Users:     http://localhost:3004"
}

# Comando down
cmd_down() {
    echo -e "${YELLOW}🛑 Deteniendo servicios...${NC}"
    docker compose down
    echo -e "${GREEN}✅ Servicios detenidos${NC}"
}

# Comando restart
cmd_restart() {
    echo -e "${YELLOW}🔄 Reiniciando servicios...${NC}"
    docker compose restart
    echo -e "${GREEN}✅ Servicios reiniciados${NC}"
}

# Comando logs
cmd_logs() {
    if [ -z "$2" ]; then
        echo -e "${GREEN}📋 Logs de todos los servicios:${NC}"
        docker compose logs -f
    else
        echo -e "${GREEN}📋 Logs de $2:${NC}"
        docker compose logs -f "$2"
    fi
}

# Comando ps
cmd_ps() {
    echo -e "${GREEN}📊 Estado de los servicios:${NC}"
    docker compose ps
}

# Comando clean
cmd_clean() {
    echo -e "${YELLOW}🧹 Limpiando contenedores y volúmenes...${NC}"
    docker compose down -v
    echo -e "${GREEN}✅ Limpieza completada${NC}"
}

# Comando rebuild
cmd_rebuild() {
    echo -e "${YELLOW}🔄 Reconstruyendo todo desde cero...${NC}"
    docker compose down -v
    docker compose build --no-cache
    docker compose up -d
    echo -e "${GREEN}✅ Reconstrucción completada${NC}"
}

# Comando health
cmd_health() {
    echo -e "${GREEN}🏥 Verificando health checks...${NC}"
    echo ""
    
    # Verificar si jq está disponible
    if command -v jq &> /dev/null; then
        JQ_CMD="jq ."
        USE_JQ=true
    else
        JQ_CMD="python3 -m json.tool 2>/dev/null || cat"
        USE_JQ=false
        echo -e "${YELLOW}ℹ️  jq no está instalado. Usando formato básico.${NC}"
        echo -e "${YELLOW}   Para mejor formato, instala jq: brew install jq${NC}"
        echo ""
    fi
    
    echo "Gateway:"
    RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:3001/health 2>/dev/null)
    HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
    BODY=$(echo "$RESPONSE" | sed '$d')
    if [ "$HTTP_CODE" = "200" ]; then
        if [ "$USE_JQ" = true ]; then
            echo "$BODY" | eval $JQ_CMD
        else
            echo "$BODY"
        fi
        echo -e "${GREEN}✅ Gateway está saludable${NC}"
    else
        echo -e "${RED}❌ No disponible (HTTP $HTTP_CODE)${NC}"
        if [ -n "$BODY" ]; then
            echo "$BODY"
        fi
    fi
    echo ""
    
    echo "Auth Service:"
    RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:3002/health 2>/dev/null)
    HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
    BODY=$(echo "$RESPONSE" | sed '$d')
    if [ "$HTTP_CODE" = "200" ]; then
        if [ "$USE_JQ" = true ]; then
            echo "$BODY" | eval $JQ_CMD
        else
            echo "$BODY"
        fi
        echo -e "${GREEN}✅ Auth Service está saludable${NC}"
    else
        echo -e "${RED}❌ No disponible (HTTP $HTTP_CODE)${NC}"
        if [ -n "$BODY" ]; then
            echo "$BODY"
        fi
    fi
    echo ""
    
    echo "Posts Service:"
    RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:3003/health 2>/dev/null)
    HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
    BODY=$(echo "$RESPONSE" | sed '$d')
    if [ "$HTTP_CODE" = "200" ]; then
        if [ "$USE_JQ" = true ]; then
            echo "$BODY" | eval $JQ_CMD
        else
            echo "$BODY"
        fi
        echo -e "${GREEN}✅ Posts Service está saludable${NC}"
    else
        echo -e "${RED}❌ No disponible (HTTP $HTTP_CODE)${NC}"
        if [ -n "$BODY" ]; then
            echo "$BODY"
        fi
    fi
    echo ""
    
    echo "Users Service:"
    RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:3004/health 2>/dev/null)
    HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
    BODY=$(echo "$RESPONSE" | sed '$d')
    if [ "$HTTP_CODE" = "200" ]; then
        if [ "$USE_JQ" = true ]; then
            echo "$BODY" | eval $JQ_CMD
        else
            echo "$BODY"
        fi
        echo -e "${GREEN}✅ Users Service está saludable${NC}"
    else
        echo -e "${RED}❌ No disponible (HTTP $HTTP_CODE)${NC}"
        if [ -n "$BODY" ]; then
            echo "$BODY"
        fi
    fi
    echo ""
    
    echo "Todos los servicios (Gateway):"
    RESPONSE=$(curl -s -w "\n%{http_code}" http://localhost:3001/health/all 2>/dev/null)
    HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
    BODY=$(echo "$RESPONSE" | sed '$d')
    if [ "$HTTP_CODE" = "200" ]; then
        if [ "$USE_JQ" = true ]; then
            echo "$BODY" | eval $JQ_CMD
        else
            echo "$BODY"
        fi
        echo -e "${GREEN}✅ Health check completo${NC}"
    else
        echo -e "${RED}❌ No disponible (HTTP $HTTP_CODE)${NC}"
        if [ -n "$BODY" ]; then
            echo "$BODY"
        fi
    fi
}

# Comando shell
cmd_shell() {
    if [ -z "$2" ]; then
        echo -e "${RED}❌ Error: Especifica un servicio${NC}"
        echo "Uso: ./docker.sh shell [gateway|auth-service|posts-service|users-service|frontend]"
        exit 1
    fi
    echo -e "${GREEN}🐚 Abriendo shell en $2...${NC}"
    docker compose exec "$2" sh
}

# Comando clean-docker (libera espacio de Docker)
cmd_clean_docker() {
    echo -e "${YELLOW}🧹 Limpiando Docker para liberar espacio...${NC}"
    echo ""
    echo "Deteniendo contenedores..."
    docker compose down 2>/dev/null || true
    echo ""
    echo "Eliminando imágenes huérfanas..."
    docker image prune -f
    echo ""
    echo "Eliminando build cache..."
    docker builder prune -f
    echo ""
    echo "Eliminando volúmenes no usados..."
    docker volume prune -f
    echo ""
    echo -e "${GREEN}✅ Limpieza de Docker completada${NC}"
    echo ""
    echo "Espacio liberado. Puedes ejecutar 'df -h' para verificar el espacio en disco."
}

# Main
main() {
    check_docker
    
    case "$1" in
        build)
            cmd_build
            ;;
        up)
            check_env
            cmd_up
            ;;
        down)
            cmd_down
            ;;
        restart)
            cmd_restart
            ;;
        logs)
            cmd_logs "$@"
            ;;
        ps)
            cmd_ps
            ;;
        clean)
            cmd_clean
            ;;
        rebuild)
            check_env
            cmd_rebuild
            ;;
        health)
            cmd_health
            ;;
        shell)
            cmd_shell "$@"
            ;;
        clean-docker)
            cmd_clean_docker
            ;;
        help|--help|-h|"")
            show_help
            ;;
        *)
            echo -e "${RED}❌ Comando desconocido: $1${NC}"
            echo ""
            show_help
            exit 1
            ;;
    esac
}

main "$@"
