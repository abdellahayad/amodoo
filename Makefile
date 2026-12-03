DC = docker compose

DOMAIN = localhost
CERT_DIR = certs
CERT = $(CERT_DIR)/$(DOMAIN).crt
KEY = $(CERT_DIR)/$(DOMAIN).key

.DEFAULT_GOAL := run

certs:
	@if [ ! -f "$(CERT)" ] || [ ! -f "$(KEY)" ]; then \
		echo "Generating TLS certificate..."; \
		mkdir -p $(CERT_DIR); \
		openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
			-keyout $(KEY) \
			-out $(CERT) \
			-subj "/CN=$(DOMAIN)" \
			-addext "subjectAltName=DNS:$(DOMAIN),IP:127.0.0.1" && \
		chmod 600 $(KEY); \
	else \
		echo "TLS certificates already exist."; \
	fi

clean-certs:
	@rm -rf $(CERT_DIR)

build: certs
	$(DC) build

run: build up
	$(DC) exec backend chmod -R 775 storage bootstrap/cache
	$(MAKE) artisan cmd="storage:link --force"

seed:
	$(MAKE) artisan cmd="migrate --force --seed"
	

up:
	$(DC) up -d
	$(DC) exec backend chown -R www-data:www-data storage
	$(DC) exec backend chmod -R 775 storage bootstrap/cache
	


# setup: build up
# 	$(DC) exec backend chmod -R 775 storage bootstrap/cache
# 	$(MAKE) artisan cmd="storage:link --force"
# 	$(MAKE) artisan cmd="migrate --force --seed"

down:
	$(DC) down

restart:
	$(DC) restart

logs:
	$(DC) logs -f

ps:
	$(DC) ps

artisan:
	$(DC) exec backend php artisan $(cmd)

clean:
	$(DC) down

fclean: clean-certs
	$(DC) down -v --rmi local

re: fclean run

.PHONY: build up setup down restart logs ps artisan clean fclean re certs
