#!/bin/sh
set -eu

if [ -z "${PORT:-}" ]; then
  echo "PORT is required" >&2
  exit 1
fi

# Substitui só ${PORT}. Variáveis do nginx ($uri, $host) ficam intactas.
envsubst '${PORT}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

exec nginx -g 'daemon off;'
