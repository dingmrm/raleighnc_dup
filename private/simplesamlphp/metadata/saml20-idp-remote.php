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
      'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQYtyv01aS0pVOr3rQEJIALzANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMzAyMTAxODEwNDJaFw0yNjAyMTAxODEwMzlaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAss4escdzmyTBYYWB8dYASh9spbxIGV3eWDJHDFd7L2thhZwelEd/rSdDikLuhooLQUpa+XOlZ0/mV8AtTUYgkIGhrPKwnTjjDguFkvSXnjBivOw6EKpHEKtO3ryKMFv8PLBmW+heciGxIpteV57+IO48943/ND/6efa+RhuW6toAlZLqdm6GhpDo8LgkKw45iTN8Y65pPY/Mjs9te0m1UnmyL4vt54MCBM81ms/eRjL9va7UiAGzVuKO6sF0XTgzw352cJdBMgsee6Dn5sGeQYykD1xnyG6mG+bIFMOSCYozkFsglE7tx027wquurZW71lYY8u2LryekJqAqzYKKYQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQAKHL8ZYx3gx4XVUBzCJaFK3NoNbeVKrVN8Dv+b/vYLs25MAv0MyHDYfiLOa9moqt7bfDYb+C26Q/CLiG1AovrDOMd9vjXlVfuzWmLfT8lFq2NB57sKUdfuOMW0O+rnEyeD2x8O6GR/AYpodgYANSD9p6F71dRQ8dtur7YOX8ccNxcilJoJFe5GzSKkWcIF7u3WvitS4o7e5g2oAH0GLMn7amgYz9D5atYawEkBLgiFkLl1fa2UoYCUUHA1QUqQG+hW3GOvP7OeMYoP/UXusXSu1b0CyuvOK+xirG8o0U7B7WZOoFISkUpA2Z7hTsFPfYKrXTQKbANvQRJG7G2knYEI',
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
        'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQSgPlcm/w0L1O98LF5W5z5DANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMzAxMjAyMTEyNTFaFw0yNjAxMjAyMTEyNDhaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyy2HzfU5axKGmWRh7+R28KK6yYy32PMRfiWQFvmJ1n5vLfv6qjjp5PI0paUlHBv26A8MBekcKkNcGbwQ5ubbfIZlvpJcyW4usIoomklyouccWJ2TmA2a7dHKikF7Vqwdice4s96Ec5pJ88Tjt0xdRTzT8bcTK50G7FVTfcP4yO3n6ZnZb7Lp1BaS4R5UWg6RN8KKWGdF+VXGG8Jbx+YDeI6CpWw6J3wrrgc4YMtW7MgILeZdX2qVoz5W+xXsumPjbdyXKla0LBZiCMa9X/rqxuhmiSJZskP43yNuWkw6gXY0uLR+F/yt6AeE+F/Ayl1rl1X5350n40TvDsYMd/F2gQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQBnn+xSVzGWSGp/O304xSKQBmeAJIWe9XMi/GWvdUd+XZwox+hD9OEA1af+pQUChIcvhHijZmAaPs576nPBa6G/4P7IzKOkLmuurDxl18sfxdrBs7gKwXvtK1Y9AwdYeXVR/FtKk7MVVXr7FWfosVOv3mYOvrZrexDJ6/k28qEhodPKtmqKYq4ZDNDT1Oz2EAYHzbXQjK7OhGE34IU4k7NJ446Udz4H5y9IYVV/xs3kDgeiXS9g8LqgSMiTnqiTjQ9Wo2Elnv8Q07lFvk5QPnL+t/2uEe1NhViIjv/jLCPlMzsrEZldrc59Z1GYBl+IgyYSRat/a+x6EXDezCFz2lQL',
      ),
    ),
  );

}
