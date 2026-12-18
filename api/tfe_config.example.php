<?php
// Copy this file OUTSIDE public_html to /home/theforeignexpres/tfe_config.php
// Never commit real passwords to Git.
return [
    'DB_HOST' => 'localhost',
    'DB_PORT' => '3306',
    'DB_NAME' => 'theforeignexpres_tfe',
    'DB_USER' => 'theforeignexpres_tfeuser',
    'DB_PASS' => 'YOUR_DB_PASSWORD',
    'ADMIN_EMAIL' => 'admin@theforeignexpress.com',
    'ADMIN_PASSWORD' => 'CHANGE_ME_ADMIN_PASSWORD',
    'PERMISSION_PASSWORD' => 'CHANGE_ME_PERMISSION_PASSWORD',
    'JWT_SECRET' => 'CHANGE_ME_64_CHAR_RANDOM_SECRET',
    'RAZORPAY_KEY_SECRET' => 'CHANGE_ME_RAZORPAY_SECRET',
    'ALLOWED_ORIGINS' => ['https://theforeignexpress.in', 'https://www.theforeignexpress.in'],
];
