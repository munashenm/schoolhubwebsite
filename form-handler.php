<?php
/**
 * SchoolHub SA contact / demo form handler for cPanel static hosting.
 * Posts JSON or form-urlencoded fields and emails sales.
 */
if (PHP_SAPI === 'cli') {
  $checks = [
    [true, true, 200],
    [true, false, 200],
    [false, true, 200],
    [false, false, 500],
  ];
  foreach ($checks as $check) {
    $result = enquiryOutcome($check[0], $check[1]);
    if ($result['status'] !== $check[2]) {
      fwrite(STDERR, "enquiry outcome mismatch\n");
      exit(1);
    }
  }
  exit(0);
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  header('Access-Control-Allow-Methods: POST, OPTIONS');
  header('Access-Control-Allow-Headers: Content-Type');
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
if (strlen($raw) > 12000) {
  http_response_code(413);
  echo json_encode(['ok' => false, 'error' => 'This submission is too large.']);
  exit;
}
$data = [];
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';

if (stripos($contentType, 'application/json') !== false) {
  $decoded = json_decode($raw, true);
  if (is_array($decoded)) {
    $data = $decoded;
  }
} else {
  $data = $_POST;
}

// Honeypot — bots fill this; humans leave it empty
if (!empty($data['website'])) {
  http_response_code(200);
  echo json_encode(['ok' => true]);
  exit;
}

function clean($value, $max = 2000) {
  $value = trim((string) $value);
  $value = strip_tags($value);
  if (strlen($value) > $max) {
    $value = substr($value, 0, $max);
  }
  return $value;
}

function enquiryOutcome($stored, $emailed) {
  if ($stored || $emailed) {
    return ['status' => 200, 'ok' => true];
  }
  return [
    'status' => 500,
    'ok' => false,
    'error' => 'Unable to send your message right now. Please email sales@cyberdevelopers.co.za or call 087 550 1813.',
  ];
}

function enquirySecret() {
  $candidates = [];
  $configured = getenv('SCHOOLHUB_ENQUIRY_SECRET_FILE');
  if (is_string($configured) && $configured !== '') {
    $candidates[] = $configured;
  }
  $home = getenv('HOME');
  if (is_string($home) && $home !== '') {
    $candidates[] = $home . '/schoolhub-enquiry.secret';
  }
  foreach ($candidates as $path) {
    if (!is_file($path)) {
      continue;
    }
    $secretFile = realpath($path);
    $publicDir = realpath(__DIR__);
    if (!$secretFile || ($publicDir && strpos($secretFile, $publicDir) === 0)) {
      continue;
    }
    $secret = trim((string) file_get_contents($secretFile));
    if ($secret !== '') {
      return $secret;
    }
  }
  return '';
}

function recordEnquiryFailure($code) {
  $code = preg_replace('/[^a-z0-9_]/', '', (string) $code);
  $home = getenv('HOME');
  $dir = (is_string($home) && $home !== '') ? $home . '/schoolhub-private' : '';
  if ($dir === '' || (is_dir($dir) === false && @mkdir($dir, 0700, true) === false)) {
    return;
  }
  $publicDir = realpath(__DIR__);
  $realDir = realpath($dir);
  if ($publicDir && $realDir && strpos($realDir, $publicDir) === 0) {
    return;
  }
  @file_put_contents($realDir . '/enquiry-failures.log', gmdate('c') . " enquiry_storage {$code}\n", FILE_APPEND | LOCK_EX);
}

function tooManySubmissions($ip) {
  $file = sys_get_temp_dir() . '/schoolhub-enquiry-' . hash('sha256', (string) $ip);
  $now = time();
  $hits = [];
  if (is_file($file)) {
    $hits = array_values(array_filter(array_map('intval', file($file, FILE_IGNORE_NEW_LINES)), function ($time) use ($now) {
      return $time > $now - 900;
    }));
  }
  $hits[] = $now;
  @file_put_contents($file, implode("\n", array_slice($hits, -20)));
  return count($hits) > 8;
}

function storeEnquiry($secret, $payload) {
  $url = getenv('SCHOOLHUB_ENQUIRY_URL');
  if (!is_string($url) || $url === '') {
    $url = 'https://app.schoolhubsa.co.za/api/platform/enquiries';
  }
  $body = json_encode($payload);
  $timestamp = (string) time();
  $signature = hash_hmac('sha256', $timestamp . '.' . $body, $secret);
  if (!function_exists('curl_init')) {
    return 'unavailable';
  }
  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => $body,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 8,
    CURLOPT_HTTPHEADER => [
      'Content-Type: application/json',
      'X-SchoolHub-Timestamp: ' . $timestamp,
      'X-SchoolHub-Signature: ' . $signature,
    ],
  ]);
  $response = curl_exec($ch);
  $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  if ($response === false) {
    return 'unreachable';
  }
  if ($status >= 200 && $status < 300) {
    $decoded = json_decode((string) $response, true);
    if (is_array($decoded) && !empty($decoded['duplicate'])) {
      return 'duplicate';
    }
    return 'stored';
  }
  if ($status === 401) {
    return 'unauthorized';
  }
  if ($status === 413 || $status === 400) {
    return 'rejected';
  }
  return 'unavailable';
}

$formType = clean($data['formType'] ?? 'contact', 40);
$name = clean($data['name'] ?? (($data['firstName'] ?? '') . ' ' . ($data['lastName'] ?? '')), 120);
$email = clean($data['email'] ?? '', 160);
$phone = clean($data['phone'] ?? '', 60);
$institution = clean($data['institution'] ?? ($data['institutionName'] ?? ''), 160);
$institutionType = clean($data['institutionType'] ?? '', 80);
$country = clean($data['country'] ?? '', 80);
$learners = clean($data['learners'] ?? '', 40);
$enquiryType = clean($data['enquiryType'] ?? '', 80);
$message = clean($data['message'] ?? '', 4000);

if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'A valid email address is required.']);
  exit;
}

if ($name === '' || strlen($name) < 2) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Please provide your name.']);
  exit;
}

$to = 'sales@cyberdevelopers.co.za';
$isDemo = strtolower($formType) === 'demo';
$subject = $isDemo
  ? 'SchoolHub demo request — ' . ($institution !== '' ? $institution : $name)
  : 'SchoolHub contact — ' . ($enquiryType !== '' ? $enquiryType : $name);

$lines = [
  'Form: ' . ($isDemo ? 'Request a Demo' : 'Contact'),
  'Name: ' . $name,
  'Email: ' . $email,
  'Phone: ' . ($phone !== '' ? $phone : '—'),
  'Institution: ' . ($institution !== '' ? $institution : '—'),
];

if ($institutionType !== '') {
  $lines[] = 'Institution type: ' . $institutionType;
}
if ($country !== '') {
  $lines[] = 'Country: ' . $country;
}
if ($learners !== '') {
  $lines[] = 'Learners: ' . $learners;
}
if ($enquiryType !== '') {
  $lines[] = 'Enquiry type: ' . $enquiryType;
}

$lines[] = '';
$lines[] = 'Message:';
$lines[] = $message !== '' ? $message : '—';
$lines[] = '';
$lines[] = 'Submitted: ' . gmdate('Y-m-d H:i:s') . ' UTC';
$lines[] = 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? 'unknown');

$body = implode("\n", $lines);

$headers = [
  'From: SchoolHub Website <noreply@schoolhubsa.co.za>',
  'Reply-To: ' . $name . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'X-Mailer: SchoolHub-Form-Handler',
];

$submission = clean($data['submissionId'] ?? '', 80);
if (!preg_match('/^[A-Za-z0-9_-]{8,80}$/', $submission)) {
  $submission = bin2hex(random_bytes(16));
}
$requestType = 'contact';
if ($isDemo) {
  $requestType = strtolower($enquiryType) === 'trial' ? 'trial' : 'demo';
}
$secret = enquirySecret();
$stored = false;
$storage = '';
if ($secret === '') {
  recordEnquiryFailure('not_configured');
} elseif (tooManySubmissions($_SERVER['REMOTE_ADDR'] ?? 'unknown')) {
  recordEnquiryFailure('rate_limited');
} else {
  $storage = storeEnquiry($secret, [
    'enquiryKey' => $submission,
    'requestType' => $requestType,
    'institutionName' => $institution,
    'institutionType' => $institutionType,
    'contactName' => $name,
    'contactEmail' => $email,
    'contactPhone' => $phone,
    'province' => $country !== '' ? $country : '',
    'location' => $country,
    'estimatedLearners' => $learners,
    'message' => $message,
  ]);
  $stored = $storage === 'stored' || $storage === 'duplicate';
  if (!$stored) {
    recordEnquiryFailure($storage);
  }
}

$sent = false;
if ($storage !== 'duplicate') {
  $sent = @mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));
}
$result = enquiryOutcome($stored, (bool) $sent);
http_response_code($result['status']);
echo json_encode($result);
