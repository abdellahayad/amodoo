DC = docker compose

.DEFAULT_GOAL := setup

build:
	$(DC) build

up:
	$(DC) up -d


setup: build up
	$(DC) exec backend chmod -R 775 storage bootstrap/cache
	$(MAKE) artisan cmd="storage:link --force"
	$(MAKE) artisan cmd="migrate --force --seed"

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

re: fclean setup

.PHONY: build up setup down restart logs ps artisan clean fclean re
