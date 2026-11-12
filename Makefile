DC = docker compose

.DEFAULT_GOAL := run

build:
	$(DC) build

run: build up
	$(DC) exec backend chmod -R 775 storage bootstrap/cache
	$(MAKE) artisan cmd="storage:link --force"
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

fclean:
	$(DC) down -v --rmi local

re: fclean run

.PHONY: build up setup down restart logs ps artisan clean fclean re
