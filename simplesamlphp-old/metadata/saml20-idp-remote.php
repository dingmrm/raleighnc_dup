<?php
$metadata['https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/'] = array (
  'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
  'contacts' => 
  array (
  ),
  'metadata-set' => 'saml20-idp-remote',
  'SingleSignOnService' => 
  array (
    0 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
      'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
    ),
    1 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
      'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
    ),
  ),
  'SingleLogoutService' => 
  array (
    0 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
      'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
    ),
  ),
  'ArtifactResolutionService' => 
  array (
  ),
  'NameIDFormats' => 
  array (
  ),
  'keys' => 
  array (
    0 => 
    array (
      'encryption' => false,
      'signing' => true,
      'type' => 'X509Certificate',
      'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQUZbWb74a3oxOynrDdcpBxTANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMDAyMTkyMDQ1MjZaFw0yMzAyMTkyMDQ1MjZaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA05rryM3DtnoZ2CjoRd2n8ajJ/zU6eVGrVSXzdQs1B9w3DtOqUEh0Piuvz7kdjBQYAZMTXE3gB6K7oGRqkCY9lqVOJ7P66blYm6t9gUDNe0yZCE1kGI6A3EhOeETtnei9CaBcw3VlrIP4eo+o0DboLkxW9p1IuV+TdX/1hJ8nra0BJ27IVpE5Jv2crUt5wBqQF1vbrK4wmZTjb37/mLI4HKpfI5L6VujgMDRs6MSsIAAAPfAU30AG+M2N6cPAP7pg7wvdZJYITMxEzhfaijhwjA9b9wcLq/oQHmcTZ5qEDjYDUDtN5RDRt0271a5eze0GCixQGpcczIfqFEysJXlxSQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQCS4dYymiF5fvGuT/Lm4ZsqQiFhirWpQcRlULQMWxtlCM6MchZ8efz/F8velY5qZ6cXzd8DbKJV60W6dZiBlptnxKfeN7USullsPms97ja4ZtK/cM+UbtzxYJTwqVBAXo4cgdKEnS0rIY5c5op3mz27nMTnwt7Iyatph4GaMKeNjRHgyiRTtNXXbmq572D5XsA3A7bjItpVLrMrQqSe82rDsBXS02hpVswvp1mR8nHJQHdNJBnJE3Zsggm63kNYLD63Yq8L66sOf7qayS3HF1DA5KtiEuwP7c9JcqpV/eJlSf8dJ6+dD+hVyBZEnu0yklnzguW/3I4ybjECJgyjDv+s',
    ),
  ),
);
if(isset($_ENV['PANTHEON_ENVIRONMENT']) && $_ENV['PANTHEON_ENVIRONMENT'] != "live"){
    $metadata['https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/'] = array (
    'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
    'contacts' => 
    array (
    ),
    'metadata-set' => 'saml20-idp-remote',
    'SingleSignOnService' => 
    array (
      0 => 
      array (
        'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
        'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
      ),
      1 => 
      array (
        'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
        'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
      ),
    ),
    'SingleLogoutService' => 
    array (
      0 => 
      array (
        'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
        'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
      ),
    ),
    'ArtifactResolutionService' => 
    array (
    ),
    'NameIDFormats' => 
    array (
    ),
    'keys' => 
    array (
      0 => 
      array (
        'encryption' => false,
        'signing' => true,
        'type' => 'X509Certificate',
        'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQOqrpbgC7JJFGnqKqXsTsyTANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMDAyMTkxOTExNTdaFw0yMzAyMTkxOTExNTdaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArW5/UtUGE1iaIpD/aJSnCHGbgJVMTIAVneybtHqF5wn3XH3pWoIjD+9s7ZRVpzgcW1YHQabmSlvcMH7kgxfZaUwhFC3g3OcKo2yLVj4udPIqjlB1y1XXwUdGpUIipsW0Fcnm3CXoWK+5v07QxqeoqfGkfkS1nAtvQIoLbXGwCgnRJ99jYayUklvwNnBTTNvMPGsCo3LOIa+TE6FU7FwDNxlltBXWHZBMabbek0JC/NIkBWcM+e23Xv5kgLQOP4qsCOlddDxGFgkAwvo+ZeK1GiUNcdjIeleYEwA8SQz13ajDwcTom06M8TFx1nGHtRL8vX4YG/JJUgnd9grrzAjw4QIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQAm2UbVm1QJIMA16+oy+IV9KRQsHPujjOqOGqwHv8eRahmpQA8eQOe/Wlrum5l+haHgcREwVfjKCMnQA3wcUwIdFNRykML//yokZfDvdBdUOXuRAbJNdHixOCusS+uz4pU7RbsdyqMHaytd8ozXS/kmNPOYMGDjG8KnnaMBu6Y9Esd78FYPjGrIP5PjD1s3nypHqp6unyGv+WdbaWpQMfJfKOFGqEjEpaikLjNRUdaszMZKrd0vv4Q36SRY4/xmXIv5Vtk29VtLvuG/QJbvNWAqDhJKo3boc+R6RB48xida//k7Dt5XGtRN/5g32zcmGQmzAfgEGQmAh/fdT8AfsKLw',
      ),
    ),
  );

}
