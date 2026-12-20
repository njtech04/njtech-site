<?php
/**
 * Formulaire de contact njtech.fr — envoi direct par l'hébergement OVH (fonction mail()).
 * Aucun service tiers : le message part vers contact@njtech.fr, avec l'adresse
 * du visiteur en « Répondre à ».
 */

declare(strict_types=1);

const DESTINATAIRE = 'contact@njtech.fr';
const EXPEDITEUR   = 'no-reply@njtech.fr';
const MAX_ENVOIS_PAR_HEURE = 5;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function repondre(bool $ok, string $erreur = '', int $code = 200): void
{
    http_response_code($code);
    echo json_encode($ok ? ['success' => true] : ['success' => false, 'error' => $erreur], JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    repondre(false, 'Méthode non autorisée.', 405);
}

// Pot de miel anti-robots : un humain ne coche jamais ce champ caché.
if (!empty($_POST['botcheck'])) {
    repondre(true);
}

$champ = static function (string $nom, int $max): string {
    $v = trim((string) ($_POST[$nom] ?? ''));
    return mb_substr($v, 0, $max);
};
$uneLigne = static fn (string $v): string => trim(preg_replace('/[\r\n]+/', ' ', $v) ?? '');

$nom        = $uneLigne($champ('name', 120));
$entreprise = $uneLigne($champ('company', 160));
$email      = $uneLigne($champ('email', 200));
$telephone  = $uneLigne($champ('phone', 40));
$type       = $uneLigne($champ('type', 120));
$message    = $champ('message', 5000);

if ($nom === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    repondre(false, 'Merci de renseigner votre nom, une adresse e-mail valide et votre message.', 422);
}

// Limite simple : 5 envois par heure et par adresse IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';
$fichier = sys_get_temp_dir() . '/njtech_contact_' . hash('sha256', $ip);
$maintenant = time();
$envois = [];
if (is_file($fichier)) {
    $envois = array_filter(
        array_map('intval', explode(',', (string) file_get_contents($fichier))),
        static fn (int $t): bool => $t > $maintenant - 3600
    );
}
if (count($envois) >= MAX_ENVOIS_PAR_HEURE) {
    repondre(false, 'Trop de messages envoyés. Merci de réessayer plus tard ou d\'écrire à ' . DESTINATAIRE . '.', 429);
}

$sujet = 'Demande de contact njtech.fr — ' . $nom . ($entreprise !== '' ? ' (' . $entreprise . ')' : '');

$corps  = "Nouvelle demande reçue depuis le formulaire de contact de njtech.fr\n";
$corps .= str_repeat('-', 60) . "\n\n";
$corps .= "Nom : {$nom}\n";
$corps .= 'Entreprise : ' . ($entreprise !== '' ? $entreprise : '—') . "\n";
$corps .= "E-mail : {$email}\n";
$corps .= 'Téléphone : ' . ($telephone !== '' ? $telephone : '—') . "\n";
$corps .= 'Type d\'intervention : ' . ($type !== '' ? $type : '—') . "\n\n";
$corps .= "Message :\n{$message}\n\n";
$corps .= str_repeat('-', 60) . "\n";
$corps .= 'Envoyé le ' . date('d/m/Y à H:i') . " — répondez directement à cet e-mail pour écrire au demandeur.\n";

$entetes = [
    'From: =?UTF-8?B?' . base64_encode('Site njtech.fr') . '?= <' . EXPEDITEUR . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: njtech.fr',
];

$envoye = mail(
    DESTINATAIRE,
    '=?UTF-8?B?' . base64_encode($sujet) . '?=',
    $corps,
    implode("\r\n", $entetes),
    '-f' . EXPEDITEUR
);

if (!$envoye) {
    repondre(false, 'L\'envoi a échoué. Merci d\'écrire directement à ' . DESTINATAIRE . '.', 500);
}

$envois[] = $maintenant;
@file_put_contents($fichier, implode(',', $envois), LOCK_EX);

repondre(true);
