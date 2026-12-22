#!/bin/sh
# Start script of the Docker image. Hosts such as Railway mount the data volume as root, so the
# data folder is first handed to the unprivileged user, and the server then runs as that user.
set -e
user="${RUN_AS:-node}"
dir="$(dirname "${DATA_FILE:-/data/store.json}")"
if [ "$(id -u)" = "0" ]; then
  mkdir -p "$dir"
  chown -R "$user" "$dir"
  exec setpriv --reuid="$(id -u "$user")" --regid="$(id -g "$user")" --init-groups env HOME="/home/$user" "$@"
fi
exec "$@"
