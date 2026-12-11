<?php

use Illuminate\Support\Env;

require dirname(__DIR__).'/vendor/autoload.php';

$testEnvironment = [
    'APP_ENV' => 'testing',
    'APP_CONFIG_CACHE' => '/tmp/epsilon-myfolio-test-config.php',
    'DB_CONNECTION' => 'sqlite',
    'DB_DATABASE' => ':memory:',
    'DB_URL' => '',
];

foreach ($testEnvironment as $key => $value) {
    putenv($key.'='.$value);
    $_ENV[$key] = $value;
    $_SERVER[$key] = $value;
}

Env::enablePutenv();
