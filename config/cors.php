<?php

return [

    'paths' => ['api/*', 'jwt/refresh'],

    'allowed_methods' => ['*'],

    'allowed_origins' => ['http://localhost:3000'], // أو حدد: 

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];