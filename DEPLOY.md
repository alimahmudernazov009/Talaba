# Production deployment

This deployment template is not yet a live service. Replace every `example.uz` value and every `replace-me` value before use.

## Requirements

- Ubuntu Server 24.04 (or another supported Linux host) with Docker Engine and Compose v2
- DNS `A`/`AAAA` records for the site pointing at the server
- A firewall allowing inbound TCP 80/443 only; do not expose PostgreSQL, Redis, or MinIO publicly
- A valid SMTP account and S3-compatible file storage

## First deployment

1. Copy the project to the server and create `.env.production` from `.env.production.example`.
2. Set strong, unique database/JWT/object-store credentials. Keep this file readable only by the deployment user.
3. Replace `example.uz` in `deploy/nginx.conf` and both public URL values in `.env.production`.
4. Start the database and Redis: `docker compose -f docker-compose.prod.yml up -d postgres redis`.
5. Build the API/web and start the stack: `docker compose -f docker-compose.prod.yml up -d --build`.
6. Apply migrations with the release image using the API package migration command; verify `/api/docs`, the home page, and logs before directing users to the site.
7. Obtain Let’s Encrypt certificates with Certbot using the mounted `certbot/www` and `certbot/conf` directories. Confirm certificate renewal before enabling the TLS server block.
8. Configure off-host encrypted PostgreSQL backups and a retention schedule before production traffic.

Do not run development seeds with real users or production credentials. Roll out schema changes using reviewed migrations and take a backup first.

## Updates and rollback

Fetch the reviewed release, rebuild with `docker compose -f docker-compose.prod.yml up -d --build`, apply the migration, and check application health/logs. Keep the prior image tag and database backup available until the new release is verified. For rollback, restore the previous image and follow the migration’s documented rollback or restore the pre-deployment database backup.

## Nginx and TLS

`deploy/nginx.conf` is a template for HTTP-to-HTTPS redirection and reverse proxying. Replace the sample host and certificate paths, obtain certificates before activating its TLS block, and verify renewal with Certbot. Do not copy a generated private key into the repository.
