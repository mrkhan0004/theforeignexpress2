<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$cfgPath = dirname(__DIR__, 2) . '/tfe_config.php';
if (!file_exists($cfgPath)) {
    $cfgPath = '/home/theforeignexpres/tfe_config.php';
}
$CFG = file_exists($cfgPath) ? (require $cfgPath) : [];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = $CFG['ALLOWED_ORIGINS'] ?? ['https://theforeignexpress.in', 'https://www.theforeignexpress.in'];
if ($origin && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
} else {
    header('Access-Control-Allow-Origin: https://theforeignexpress.in');
}
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(200);
    echo json_encode(['ok' => true]);
    exit;
}

function json_out(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function now_ms(): int {
    return (int) round(microtime(true) * 1000);
}

function get_json_body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function cfg_val(array $CFG, string $key, string $default = ''): string {
    if (isset($CFG[$key]) && $CFG[$key] !== '') return (string) $CFG[$key];
    $env = getenv($key);
    return ($env !== false && $env !== '') ? (string) $env : $default;
}

function db_conn(array $CFG): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $host = cfg_val($CFG, 'DB_HOST', 'localhost');
    $port = cfg_val($CFG, 'DB_PORT', '3306');
    $name = cfg_val($CFG, 'DB_NAME', 'theforeignexpres_tfe');
    $user = cfg_val($CFG, 'DB_USER', 'theforeignexpres_tfeuser');
    $pass = cfg_val($CFG, 'DB_PASS', '');
    $dsn = "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4";
    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    return $pdo;
}

function b64u_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function b64u_decode(string $data): string {
    $pad = strlen($data) % 4;
    if ($pad) $data .= str_repeat('=', 4 - $pad);
    return (string) base64_decode(strtr($data, '-_', '+/'));
}

function sign_token(array $payload, string $secret, int $ttl = 604800): string {
    $payload['exp'] = time() + $ttl;
    $raw = b64u_encode((string) json_encode($payload));
    $sig = hash_hmac('sha256', $raw, $secret);
    return $raw . '.' . $sig;
}

function verify_token(string $token, string $secret): ?array {
    if (strpos($token, '.') === false) return null;
    [$raw, $sig] = explode('.', $token, 2);
    $expected = hash_hmac('sha256', $raw, $secret);
    if (!hash_equals($expected, $sig)) return null;
    $data = json_decode(b64u_decode($raw), true);
    if (!is_array($data) || (int) ($data['exp'] ?? 0) < time()) return null;
    return $data;
}

function current_actor(array $CFG): ?array {
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
    if (stripos($auth, 'Bearer ') !== 0) return null;
    $tok = trim(substr($auth, 7));
    $secret = cfg_val($CFG, 'JWT_SECRET', 'dev-secret');
    return verify_token($tok, $secret);
}

function serialize_user(array $u, ?array $acc): array {
    return [
        'id' => (int) $u['id'],
        'name' => $u['name'],
        'email' => $u['email'],
        'phone' => $u['phone'] ?? '',
        'country' => $u['country'] ?? '',
        'band' => $u['band'] ?? '',
        'target' => $u['target_band'] ?? '',
        'plan' => $u['plan'] ?? 'free',
        'ieltsUnlocked' => (bool) ($acc && (int) $acc['unlocked'] === 1),
        'ieltsPermissions' => [
            'collections' => $acc ? (json_decode($acc['collections_json'], true) ?: []) : [],
            'skills' => $acc ? (json_decode($acc['skills_json'], true) ?: []) : [],
            'tests' => $acc ? (json_decode($acc['tests_json'], true) ?: []) : [],
        ],
        'ieltsUnlockedBy' => $acc ? ($acc['unlocked_by'] ?? null) : null,
        'ieltsUnlockedAt' => ($acc && (int) $acc['unlocked'] === 1) ? (int) $acc['updated_at'] : null,
        'created' => (int) $u['created_at'],
    ];
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$route = preg_replace('#^/api#', '', $uriPath);
if ($route === '') $route = '/';

try {
    if ($method === 'GET' && ($route === '/' || $route === '/health')) {
        json_out(200, ['ok' => true, 'service' => 'theforeignexpress-php-api']);
    }

    $jwtSecret = cfg_val($CFG, 'JWT_SECRET', 'dev-secret');

    if ($method === 'POST' && $route === '/auth/register') {
        $b = get_json_body();
        $name = trim((string) ($b['name'] ?? ''));
        $email = strtolower(trim((string) ($b['email'] ?? '')));
        $pass = (string) ($b['password'] ?? '');
        if ($name === '' || $email === '' || $pass === '') {
            json_out(400, ['detail' => 'Missing required fields']);
        }
        $pdo = db_conn($CFG);
        $chk = $pdo->prepare('SELECT id FROM users WHERE email = ?');
        $chk->execute([$email]);
        if ($chk->fetch()) json_out(409, ['detail' => 'Email already registered']);

        $hash = password_hash($pass, PASSWORD_BCRYPT);
        $ts = now_ms();
        $ins = $pdo->prepare('INSERT INTO users (name,email,phone,password_hash,country,band,target_band,plan,created_at) VALUES (?,?,?,?,?,?,?,\'free\',?)');
        $ins->execute([$name, $email, trim((string) ($b['phone'] ?? '')), $hash, trim((string) ($b['country'] ?? '')), trim((string) ($b['band'] ?? '')), trim((string) ($b['target'] ?? '')), $ts]);
        $uid = (int) $pdo->lastInsertId();
        $accIns = $pdo->prepare('INSERT INTO ielts_access (user_id,unlocked,collections_json,skills_json,tests_json,updated_at) VALUES (?,0,\'[]\',\'[]\',\'[]\',?)');
        $accIns->execute([$uid, $ts]);

        $u = $pdo->query("SELECT * FROM users WHERE id = {$uid}")->fetch();
        $acc = $pdo->query("SELECT * FROM ielts_access WHERE user_id = {$uid}")->fetch();
        $tok = sign_token(['role' => 'student', 'sub' => $email, 'uid' => $uid], $jwtSecret);
        json_out(200, ['ok' => true, 'token' => $tok, 'user' => serialize_user($u, $acc)]);
    }

    if ($method === 'POST' && $route === '/auth/login') {
        $b = get_json_body();
        $email = strtolower(trim((string) ($b['email'] ?? '')));
        $pass = (string) ($b['password'] ?? '');
        $pdo = db_conn($CFG);
        $st = $pdo->prepare('SELECT * FROM users WHERE email = ?');
        $st->execute([$email]);
        $u = $st->fetch();
        if (!$u || !password_verify($pass, $u['password_hash'])) {
            json_out(401, ['detail' => 'Invalid email or password']);
        }
        $ast = $pdo->prepare('SELECT * FROM ielts_access WHERE user_id = ?');
        $ast->execute([(int) $u['id']]);
        $acc = $ast->fetch() ?: null;
        $tok = sign_token(['role' => 'student', 'sub' => $email, 'uid' => (int) $u['id']], $jwtSecret);
        json_out(200, ['ok' => true, 'token' => $tok, 'user' => serialize_user($u, $acc)]);
    }

    if ($method === 'GET' && $route === '/auth/me') {
        $actor = current_actor($CFG);
        if (!$actor) json_out(401, ['detail' => 'Authentication required']);
        if (($actor['role'] ?? '') === 'admin') {
            json_out(200, ['ok' => true, 'role' => 'admin', 'email' => $actor['sub']]);
        }
        $pdo = db_conn($CFG);
        $st = $pdo->prepare('SELECT * FROM users WHERE id = ?');
        $st->execute([(int) $actor['uid']]);
        $u = $st->fetch();
        if (!$u) json_out(404, ['detail' => 'User not found']);
        $ast = $pdo->prepare('SELECT * FROM ielts_access WHERE user_id = ?');
        $ast->execute([(int) $u['id']]);
        $acc = $ast->fetch() ?: null;
        json_out(200, ['ok' => true, 'role' => 'student', 'user' => serialize_user($u, $acc)]);
    }

    if ($method === 'POST' && $route === '/admin/login') {
        $b = get_json_body();
        $admEmail = strtolower(cfg_val($CFG, 'ADMIN_EMAIL', 'admin@theforeignexpress.com'));
        $admPass = cfg_val($CFG, 'ADMIN_PASSWORD', '');
        if ($admPass === '') json_out(503, ['detail' => 'ADMIN_PASSWORD not configured in tfe_config.php']);
        if (strtolower(trim((string) ($b['email'] ?? ''))) !== $admEmail || !hash_equals($admPass, (string) ($b['password'] ?? ''))) {
            json_out(401, ['detail' => 'Invalid admin credentials']);
        }
        $tok = sign_token(['role' => 'admin', 'sub' => $admEmail], $jwtSecret);
        json_out(200, ['ok' => true, 'token' => $tok]);
    }

    if ($method === 'GET' && $route === '/admin/users') {
        $actor = current_actor($CFG);
        if (!$actor || ($actor['role'] ?? '') !== 'admin') json_out(403, ['detail' => 'Admin role required']);
        $pdo = db_conn($CFG);
        $rows = $pdo->query('SELECT * FROM users ORDER BY created_at DESC')->fetchAll();
        $out = [];
        $ast = $pdo->prepare('SELECT * FROM ielts_access WHERE user_id = ?');
        foreach ($rows as $u) {
            $ast->execute([(int) $u['id']]);
            $acc = $ast->fetch() ?: null;
            $out[] = serialize_user($u, $acc);
        }
        json_out(200, ['ok' => true, 'users' => $out]);
    }

    if ($method === 'POST' && $route === '/admin/access') {
        $actor = current_actor($CFG);
        if (!$actor || ($actor['role'] ?? '') !== 'admin') json_out(403, ['detail' => 'Admin role required']);
        $b = get_json_body();
        $permPass = cfg_val($CFG, 'PERMISSION_PASSWORD', '');
        if ($permPass === '' || !hash_equals($permPass, trim((string) ($b['permission_password'] ?? '')))) {
            json_out(403, ['detail' => 'Invalid permission password']);
        }
        $pdo = db_conn($CFG);
        $st = $pdo->prepare('SELECT * FROM users WHERE email = ?');
        $st->execute([strtolower(trim((string) ($b['email'] ?? '')))]);
        $u = $st->fetch();
        if (!$u) json_out(404, ['detail' => 'Student not found']);

        $cols = is_array($b['collections'] ?? null) ? array_values($b['collections']) : [];
        $skills = is_array($b['skills'] ?? null) ? array_values($b['skills']) : [];
        $tests = is_array($b['tests'] ?? null) ? array_values(array_filter(array_map('trim', $b['tests']))) : [];
        $active = ((count($cols) > 0 && count($skills) > 0) || count($tests) > 0) ? 1 : 0;
        $ts = now_ms();

        $up = $pdo->prepare('UPDATE ielts_access SET unlocked=?, collections_json=?, skills_json=?, tests_json=?, unlocked_by=?, updated_at=? WHERE user_id=?');
        $up->execute([$active, json_encode($cols), json_encode($skills), json_encode($tests), $active ? 'Admin (Granular)' : null, $ts, (int) $u['id']]);
        $upU = $pdo->prepare('UPDATE users SET plan=? WHERE id=?');
        $upU->execute([$active ? 'IELTS Enrolled (Custom)' : 'free', (int) $u['id']]);

        $u2 = $pdo->query('SELECT * FROM users WHERE id = ' . (int) $u['id'])->fetch();
        $acc2 = $pdo->query('SELECT * FROM ielts_access WHERE user_id = ' . (int) $u['id'])->fetch();
        json_out(200, ['ok' => true, 'user' => serialize_user($u2, $acc2)]);
    }

    if ($method === 'POST' && $route === '/leads') {
        $b = get_json_body();
        $pdo = db_conn($CFG);
        $st = $pdo->prepare('INSERT INTO leads (source,name,email,phone,country,band,message,status,owner,created_at) VALUES (?,?,?,?,?,?,?,\'New\',\'Unassigned\',?)');
        $st->execute([
            (string) ($b['source'] ?? 'Homepage Enquiry'),
            trim((string) ($b['name'] ?? '')),
            strtolower(trim((string) ($b['email'] ?? ''))),
            trim((string) ($b['phone'] ?? '')),
            trim((string) ($b['country'] ?? '')),
            trim((string) ($b['band'] ?? '')),
            trim((string) ($b['message'] ?? '')),
            now_ms(),
        ]);
        json_out(200, ['ok' => true, 'id' => (int) $pdo->lastInsertId()]);
    }

    if ($method === 'GET' && $route === '/admin/leads') {
        $actor = current_actor($CFG);
        if (!$actor || ($actor['role'] ?? '') !== 'admin') json_out(403, ['detail' => 'Admin role required']);
        $pdo = db_conn($CFG);
        $rows = $pdo->query('SELECT id,source,name,email,phone,country,band,message,status,owner,created_at AS created FROM leads ORDER BY created_at DESC')->fetchAll();
        json_out(200, ['ok' => true, 'leads' => $rows]);
    }

    if ($method === 'POST' && $route === '/payments/verify') {
        $actor = current_actor($CFG);
        if (!$actor || ($actor['role'] ?? '') !== 'student') json_out(403, ['detail' => 'Student session required']);
        $rzpSecret = cfg_val($CFG, 'RAZORPAY_KEY_SECRET', '');
        if ($rzpSecret === '') json_out(503, ['detail' => 'RAZORPAY_KEY_SECRET not configured']);
        $b = get_json_body();
        $orderId = (string) ($b['razorpay_order_id'] ?? '');
        $payId = (string) ($b['razorpay_payment_id'] ?? '');
        $sig = (string) ($b['razorpay_signature'] ?? '');
        $expected = hash_hmac('sha256', $orderId . '|' . $payId, $rzpSecret);
        if (!hash_equals($expected, $sig)) json_out(400, ['detail' => 'Invalid Razorpay payment signature']);

        $pdo = db_conn($CFG);
        $ts = now_ms();
        $ins = $pdo->prepare('INSERT INTO payments (user_id,razorpay_order_id,razorpay_payment_id,razorpay_signature,amount_paise,currency,status,verified_at) VALUES (?,?,?,?,?,\'INR\',\'verified\',?)');
        $ins->execute([(int) $actor['uid'], $orderId, $payId, $sig, (int) ($b['amount_paise'] ?? 149900), $ts]);

        $up = $pdo->prepare('UPDATE ielts_access SET unlocked=1, collections_json=?, skills_json=?, tests_json=\'[]\', unlocked_by=\'Razorpay Verified\', updated_at=? WHERE user_id=?');
        $up->execute([json_encode(['express', 'cambridge', 'actual']), json_encode(['li', 'rd', 'wr', 'sp', 'full']), $ts, (int) $actor['uid']]);
        $pdo->prepare('UPDATE users SET plan=\'IELTS Pro (Verified)\' WHERE id=?')->execute([(int) $actor['uid']]);

        $u2 = $pdo->query('SELECT * FROM users WHERE id = ' . (int) $actor['uid'])->fetch();
        $acc2 = $pdo->query('SELECT * FROM ielts_access WHERE user_id = ' . (int) $actor['uid'])->fetch();
        json_out(200, ['ok' => true, 'user' => serialize_user($u2, $acc2)]);
    }

    if ($method === 'GET' && $route === '/stories') {
        $pdo = db_conn($CFG);
        $rows = $pdo->query('SELECT id, initials AS i, name AS n, result_summary AS r, quote AS t FROM student_stories ORDER BY updated_at DESC')->fetchAll();
        json_out(200, ['ok' => true, 'stories' => $rows]);
    }

    json_out(404, ['detail' => 'Not found', 'route' => $route]);
} catch (Throwable $e) {
    json_out(500, ['detail' => 'Server error: ' . $e->getMessage()]);
}
