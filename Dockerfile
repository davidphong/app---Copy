#Property of Independent Security Evaluators

FROM node:9 as build

WORKDIR /app

ADD ./ /app

ADD deployscript.sh /usr/local/bin/

ADD docker-entrypoint.sh /usr/local/bin/

RUN chmod +x /usr/local/bin/deployscript.sh

RUN chmod +x /usr/local/bin/docker-entrypoint.sh

CMD [ "/usr/local/bin/deployscript.sh" ] 

# ENTRYPOINT [ "/usr/local/bin/docker-entrypoint.sh" ]
