# TLS — recette site CGF Gestion

Ingress attend le Secret Kubernetes :

`cgfgestion-frontend-tls` dans le namespace `cgfgestion-recette`

Host : `website.cgfgestion.com` (DNS → `192.168.100.10`)

## Créer le Secret (sur le serveur k3s)

```bash
sudo k3s kubectl create namespace cgfgestion-recette --dry-run=client -o yaml | sudo k3s kubectl apply -f -

openssl req -x509 -nodes -newkey rsa:2048 -days 825 \
  -keyout /tmp/cgfgestion-fe.key -out /tmp/cgfgestion-fe.crt \
  -subj "/CN=website.cgfgestion.com" \
  -addext "subjectAltName=DNS:website.cgfgestion.com,IP:192.168.100.10"

sudo k3s kubectl -n cgfgestion-recette create secret tls cgfgestion-frontend-tls \
  --cert=/tmp/cgfgestion-fe.crt \
  --key=/tmp/cgfgestion-fe.key \
  --dry-run=client -o yaml | sudo k3s kubectl apply -f -
```

Sans ce Secret, Traefik sert le certificat par défaut.
