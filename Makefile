DC = docker compose

.DEFAULT_GOAL := setup

build:
	$(DC) build

up:
	$(DC) up -d

setup: build up
	docker compose exec backend chmod -R 777 storage bootstrap/cache /tmp
	$(MAKE) artisan cmd="storage:link"
	$(MAKE) artisan cmd="migrate"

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

fclean:
	$(DC) down -v --rmi local

re: fclean build up

.PHONY: build up setup down restart logs ps artisan clean fclean re