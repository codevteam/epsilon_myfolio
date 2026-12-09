ARG COMPOSER_IMAGE=composer:2

FROM ${COMPOSER_IMAGE} AS base

ENV COMPOSER_HOME=/root/.composer

RUN mkdir -p "$COMPOSER_HOME" \
    && chmod 700 "$COMPOSER_HOME" \
    && composer self-update --stable

FROM base AS php

ARG ALPINE_MIRROR=
ARG PACKAGIST_MIRROR=

RUN if [ -n "$ALPINE_MIRROR" ]; then \
        sed -i "s#https://dl-cdn.alpinelinux.org/alpine#$ALPINE_MIRROR#g" /etc/apk/repositories; \
    fi \
    && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS \
    && docker-php-ext-install pdo_mysql \
    && apk del .build-deps \
    && if [ -n "$PACKAGIST_MIRROR" ]; then \
        composer config --global repo.packagist.org false \
        && composer config --global repo.packagist-mirror composer "$PACKAGIST_MIRROR"; \
    fi \
    && composer global require laravel/installer --no-interaction

ENV PATH="/root/.composer/vendor/bin:${PATH}"

WORKDIR /var/www/html

FROM base AS frontend

ARG ALPINE_MIRROR=

RUN if [ -n "$ALPINE_MIRROR" ]; then \
        sed -i "s#https://dl-cdn.alpinelinux.org/alpine#$ALPINE_MIRROR#g" /etc/apk/repositories; \
    fi \
    && apk add --no-cache nodejs-current npm

WORKDIR /var/www/html
