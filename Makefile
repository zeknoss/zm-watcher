DOCKER_USERNAME ?= zeknoss
APPLICATION_NAME ?= zm-watcher

build:
	docker build --no-cache --tag ${DOCKER_USERNAME}/${APPLICATION_NAME}:latest .

build-push:
	docker buildx build --platform linux/amd64,linux/arm64 --no-cache --push --tag ${DOCKER_USERNAME}/${APPLICATION_NAME}:latest .

push:
	docker push ${DOCKER_USERNAME}/${APPLICATION_NAME}

run:
	docker run -i --name ${APPLICATION_NAME} -p 5000:5000 ${DOCKER_USERNAME}/${APPLICATION_NAME}:latest

console:
	docker container attach ${APPLICATION_NAME}-local

stop:
	docker container kill ${APPLICATION_NAME}-local
	docker container rm ${APPLICATION_NAME}-local

local:
	docker build --no-cache -t ${APPLICATION_NAME}-local .
	docker run -d -p 5000:5000 ${APPLICATION_NAME}-local

sh:
	docker container exec -it ${APPLICATION_NAME}-local sh
