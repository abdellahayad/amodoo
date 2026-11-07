DC = docker compose

.DEFAULT_GOAL := run

build:
	$(DC) build

run: build up
	$(MAKE) artisan cmd="storage:link --force"
	$(MAKE) artisan cmd="migrate --force --seed"
	$(DC) exec backend chmod -R 775 storage bootstrap/cache

up:
	$(DC) up -d
	docker exec -it wandermatch_backend php artisan queue:work &
	docker exec -it wandermatch_backend php artisan reverb:start &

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

re: fclean build up

.PHONY: build up setup down restart logs ps artisan clean fclean re
