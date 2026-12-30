# Déploiement — SITE-WEB-CGFGESTION

Site vitrine Angular Fuse de **CGF Gestion**. Recette (domaine `website.cgfgestion.com`) et préprod.

GitOps live : **`WEBSITE-CGFGESTION-GITOPS`** (`https://github.com/CGFBOURSE/WEBSITE-CGFGESTION-GITOPS`).

## Contenu

| Chemin | Rôle |
|--------|------|
| `deploy/docker/Dockerfile` | Build Angular (`fuse`) → Nginx `:8080` |
| `deploy/docker/nginx.conf` | SPA + `/healthz` (pas de proxy backend) |
| `deploy/jenkins/Jenkinsfile` | Build / push image + bump `values-image.yaml` GitOps |
| `deploy/argocd/applications/` | Applications Argo (à appliquer sur le cluster) |
| `deploy/gitops/apps/websitegestion/<env>/cgfgestion-frontend/` | Miroir local → `WEBSITE-CGFGESTION-GITOPS` |

## Flux

```
Jenkins (branche deploy)
  → build/push docker.io/devcgfbourse/cgfgestion-frontend:<TAG>
  → bump apps/websitegestion/<env>/cgfgestion-frontend/values-image.yaml
  → push master sur WEBSITE-CGFGESTION-GITOPS
Argo CD (project websitegestion)
  → sync Helm (values.yaml + values-image.yaml)
  → pods namespace cgfgestion-recette|preprod
Accès recette
  → https://website.cgfgestion.com          (DNS → 192.168.100.10, Traefik)
  → http://192.168.100.10:30280             (NodePort de secours)
```

## Image privée Docker Hub

- Repo : `docker.io/devcgfbourse/cgfgestion-frontend` (**privé**)
- Jenkins push : credential `dockerhub-devcgfbourse`
- Cluster pull : Secret `dockerhub-devcgfbourse` dans le namespace + `imagePullSecrets` dans `values.yaml`

Créer le secret une fois par namespace :

```bash
sudo k3s kubectl create secret docker-registry dockerhub-devcgfbourse \
  --docker-server=https://index.docker.io/v1/ \
  --docker-username=cgfboursedev \
  --docker-password='***' \
  -n cgfgestion-recette
```

## Prérequis Angular

Projet `fuse` → `dist/fuse/browser`.

Build local de l’image :

```bash
docker build -f deploy/docker/Dockerfile -t cgfgestion-frontend:dev .
docker run --rm -p 8080:8080 cgfgestion-frontend:dev
# http://localhost:8080/healthz
```

## GitOps

Repo local : `C:\Users\idiagne\Desktop\websitegestion-gitops`  
Repo live : `https://github.com/CGFBOURSE/WEBSITE-CGFGESTION-GITOPS` branche **`master`**.

Points figés dans `values.yaml` recette :

- `imagePullSecrets: [{ name: dockerhub-devcgfbourse }]`
- `service.type: NodePort` + `nodePort: 30280`
- Ingress Traefik host `website.cgfgestion.com`
- TLS secret `cgfgestion-frontend-tls`

`values-image.yaml` = tag image (Jenkins only).

## Argo CD

```bash
sudo k3s kubectl apply -f argocd/projects/websitegestion.yaml
sudo k3s kubectl apply -f argocd/applications/cgfgestion-frontend-recette.yaml
```

TLS recette : `apps/websitegestion/recette/tls/README.md`.

## Jenkins

Job SCM → `deploy/jenkins/Jenkinsfile` (branche `deploy`).

Paramètres : `ENV` (`recette` \| `preprod`), `TAG` (ex. `0.1.0`), `DEPLOY=true`.

Mêmes credentials que Rapprochement : `dockerhub-devcgfbourse`, `github-jekinss`.

## Accès recette

| URL | Usage |
|-----|--------|
| `https://website.cgfgestion.com` | Recette (Traefik, DNS → `192.168.100.10`) |
| `http://website.cgfgestion.com` | Recette HTTP |
| `http://192.168.100.10:30280` | Recette NodePort |
| `http://192.168.100.10:30280/healthz` | Santé |

Aujourd’hui le domaine répond déjà depuis Traefik (`404` tant que l’Ingress n’est pas sync).
