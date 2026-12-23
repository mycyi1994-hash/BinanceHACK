#!/bin/sh
# Start script of the Docker image. Hosts such as Railway mount the data volume as root, so the
# data folder is first handed to the unprivileged user, and the server then runs as that user.
set -e
user="${RUN_AS:-node}"
file="${DATA_FILE:-/data/store.json}"
dir="$(dirname "$file")"
if [ "$(id -u)" = "0" ]; then
  mkdir -p "$dir"
  # The folder and the bot's own files in it, and nothing else that may lie there.
  case "$(cd "$dir" && pwd -P)" in
    / | /app | /bin | /dev | /etc | /home | /lib | /opt | /proc | /root | /run | /sbin | /srv | /sys | /tmp | /usr | /var)
      echo "DATA_FILE is $file. It has to lie in a folder of its own, for example /data/store.json." >&2
      exit 1
      ;;
  esac
  chown "$user" "$dir"
  # A link is left alone: whoever could write here could have it point at any file of this machine.
  for kept in "$file" "$file".*; do
    if [ -f "$kept" ] && [ ! -L "$kept" ]; then chown -h "$user" "$kept"; fi
  done
  exec setpriv --reuid="$(id -u "$user")" --regid="$(id -g "$user")" --init-groups env HOME="/home/$user" "$@"
fi
exec "$@"
