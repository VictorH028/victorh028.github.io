#!/usr/bin/env bash
# Instala/actualiza pwntools en Termux (aarch64) usando uv, evitando los
# fallos de compilación de dependencias nativas en Android.
#
# Uso:
#   ./install_pwntools_termux.sh              # instala/actualiza (como uv --upgrade)
#   ./install_pwntools_termux.sh --no-upgrade # solo instala lo que falte
#   ./install_pwntools_termux.sh -h           # ayuda

set -euo pipefail
shopt -s nullglob

UPGRADE=1
for arg in "$@"; do
    case "$arg" in
        --no-upgrade) UPGRADE=0 ;;
        -h|--help)
            sed -n '2,9p' "$0" | sed 's/^# \{0,1\}//'
            exit 0
            ;;
        *) echo "Opción desconocida: $arg" >&2; exit 2 ;;
    esac
done

# --- Comprobaciones del entorno ------------------------------------------------
if [[ -z "${PREFIX:-}" || ! -d "$PREFIX/lib" ]]; then
    echo "ERROR: esto debe ejecutarse dentro de Termux (PREFIX no definido)." >&2
    exit 1
fi

for cmd in pkg uv python; do
    if ! command -v "$cmd" >/dev/null 2>&1; then
        echo "ERROR: falta '$cmd'. Instálalo con: pkg install $cmd" >&2
        exit 1
    fi
done

SITE="$PREFIX/lib/python$(python -c 'import sys; print("%d.%d" % sys.version_info[:2])')/site-packages"
if [[ ! -d "$SITE" ]]; then
    echo "ERROR: no se encontró el directorio site-packages: $SITE" >&2
    exit 1
fi

log() { printf '\n[*] %s\n' "$*"; }

# --- 1. Dependencias nativas parcheadas por Termux -----------------------------
# En PyPI, psutil 7.x no compila en Android ("platform android is not supported")
# y cryptography/bcrypt/pynacl arrastran builds Rust que fallan con el clang
# de Termux ("Unversioned target triples are not supported!").
# Termux ya las distribuye compiladas y parcheadas.
log "Instalando paquetes parcheados de Termux..."
pkg install -y python-psutil python-cryptography python-bcrypt python-pynacl

# --- 2. Corregir el tag de los wheels de Termux para uv ------------------------
# uv descarta los wheels instalados con el tag antiguo 'android_aarch64'
# ("Platform tags mismatch") y quiere recompilarlos desde PyPI.
# Los wheels de Termux son binarios idénticos; solo se reescribe el metadato WHEEL.
log "Normalizando tags WHEEL (android_aarch64 -> android_24_arm64_v8a)..."
patched=0
for wheel_meta in "$SITE"/*.dist-info/WHEEL; do
    if grep -q -- '-android_aarch64' "$wheel_meta"; then
        sed -i 's/-android_aarch64/-android_24_arm64_v8a/g' "$wheel_meta"
        echo "    $(basename "$(dirname "$wheel_meta")")"
        patched=$((patched + 1))
    fi
done
echo "    $patched metadato(s) actualizado(s)."

# --- 3. Instalar pwntools con uv ----------------------------------------------
# UV_LINK_MODE=copy evita el warning de hardlinks entre caché y $PREFIX.
log "Instalando pwntools con uv..."
uv_args=(pip install --system)
[[ "$UPGRADE" -eq 1 ]] && uv_args+=(--upgrade)
UV_LINK_MODE=copy uv "${uv_args[@]}" pwntools

# --- 4. Symlink de libunicorn para Android ------------------------------------
# unicorn empaqueta libunicorn.so.2, pero con sys.platform == 'android' su
# cargador busca 'libunicorn.so'.
unicorn_lib="$SITE/unicorn/lib"
if [[ -f "$unicorn_lib/libunicorn.so.2" && ! -e "$unicorn_lib/libunicorn.so" ]]; then
    log "Creando symlink libunicorn.so -> libunicorn.so.2..."
    ln -s libunicorn.so.2 "$unicorn_lib/libunicorn.so"
fi

# --- 5. Verificación -----------------------------------------------------------
log "Verificando instalación..."
python - <<'PY'
import importlib.metadata as m
import pwnlib, psutil, unicorn
print(f"    pwntools  {m.version('pwntools')}")
print(f"    psutil    {m.version('psutil')} ({psutil.cpu_count()} CPUs)")
print(f"    unicorn   {unicorn.__version__}")
PY
pwn version

log "Listo."
