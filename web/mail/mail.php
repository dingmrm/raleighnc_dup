<?php

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL ^ E_DEPRECATED);

require_once 'vendor/autoload.php';

echo '<h1>Sending mail...</h1>';

/*
// Create the Transport
$transport = (new Swift_SmtpTransport('raleighnc-gov.mail.protection.outlook.com', 25, 'tls'));

// Create the Mailer using your created Transport
$mailer = new Swift_Mailer($transport);

// Create a message
$message = (new Swift_Message('Testing sending from Pantheon'))
  ->setFrom(['nicole.benes@raleighnc.gov' => 'No Reply'])
  ->setTo(['nicole.benes@raleighnc.gov'])
  ->setBody('HBlargh.')
  ;

$smimeSigner = new Swift_Signers_SMimeSigner();

$smimeSigner->setSignCertificate('wildcard_raleighnc_gov.cer', ['wildcard_raleighnc_gov.key', 'passphrase']);

$message->attachSigner($smimeSigner);

// Send the message
$result = $mailer->send($message,$failures);

echo 'Result: ' . $result;
echo '<pre>' . print_r( $failures, 1 ) . '</pre>';
*/

use Symfony\Component\Mime\Crypto\SMimeSigner;
use Symfony\Component\Mime\Crypto\SMimeEncrypter;
use Symfony\Component\Mailer\Transport;
use Symfony\Component\Mailer\Mailer;
use Symfony\Component\Mime\Email;

require_once 'vendor/autoload.php';

$transport = Transport::fromDsn('smtp://raleighnc-gov.mail.protection.outlook.com:25');
$mailer = new Mailer($transport);

$email = (new Email())
    ->from('nicole.benes@raleighnc.gov')
    ->to('nicole.benes@raleighnc.gov')
    //->cc('cc@example.com')
    //->bcc('bcc@example.com')
    //->replyTo('fabien@example.com')
    //->priority(Email::PRIORITY_HIGH)
    ->subject('Time for Symfony Mailer!')
    ->text('Sending emails is fun again!')
    ->html('<p>See Twig integration for better HTML integration!</p>');


echo '<h3>Post Send Debug Info:</h3><hr>';
echo '<pre>' . print_r( $result, 1 ) . '</pre>';

$signer = new SMimeSigner('/code/assets/wildcard_raleighnc_gov.cer', '/code/assets/wildcard_raleighnc_gov.key');

$signedEmail = $signer->sign($email);

$encrypter = new SMimeEncrypter('/code/assets/wildcard_raleighnc_gov.cer');
$encryptedEmail = $encrypter->encrypt($email);

echo '<h3> Mailer Debug Info:</h3><hr>';
echo '<pre>' . print_r( $mailer, 1 ) . '</pre>';
echo '<p></p><p></p>';


$result = $mailer->send($email);

echo '<h3>Post Send Debug Info:</h3><hr>';
echo '<pre>' . print_r( $result, 1 ) . '</pre>';
echo '<p></p><p></p>';