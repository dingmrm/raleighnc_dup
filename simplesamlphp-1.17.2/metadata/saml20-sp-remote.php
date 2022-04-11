<?php
$metadata['http://adfs.raleighnc.gov/adfs/services/trust'] = array (
  'entityid' => 'http://adfs.raleighnc.gov/adfs/services/trust',
  'contacts' => 
  array (
    0 => 
    array (
      'contactType' => 'support',
    ),
  ),
  'metadata-set' => 'saml20-sp-remote',
  'AssertionConsumerService' => 
  array (
    0 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
      'Location' => 'https://adfs.raleighnc.gov/adfs/ls/',
      'index' => 0,
      'isDefault' => true,
    ),
    1 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Artifact',
      'Location' => 'https://adfs.raleighnc.gov/adfs/ls/',
      'index' => 1,
    ),
    2 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
      'Location' => 'https://adfs.raleighnc.gov/adfs/ls/',
      'index' => 2,
    ),
  ),
  'SingleLogoutService' => 
  array (
    0 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
      'Location' => 'https://adfs.raleighnc.gov/adfs/ls/',
    ),
    1 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
      'Location' => 'https://adfs.raleighnc.gov/adfs/ls/',
    ),
  ),
  'NameIDFormat' => 'urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress',
  // 'keys' => 
  // array (
  //   0 => 
  //   array (
  //     'encryption' => true,
  //     'signing' => false,
  //     'type' => 'X509Certificate',
  //     'X509Certificate' => 'MIIC5jCCAc6gAwIBAgIQeCd0OgcRAKFCaEE/t4WZITANBgkqhkiG9w0BAQsFADAvMS0wKwYDVQQDEyRBREZTIEVuY3J5cHRpb24gLSBhZGZzLnJhbGVpZ2huYy5nb3YwHhcNMTkwNDA3MjExMzAwWhcNMjAwNDA2MjExMzAwWjAvMS0wKwYDVQQDEyRBREZTIEVuY3J5cHRpb24gLSBhZGZzLnJhbGVpZ2huYy5nb3YwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQCMEpcUHbivtPIc0NIHPCHmm0K67Z/3J3VZTR2Do17HtcIWrBcldm3JxsPPW2t4/qLkjfG+5I/DMByYjg66Cy9Tkv+kfzgiuY/WaLto4iY2GblvfhNDjk0FZrAr7lApfncCVLbBLUBAFvyjp2ugOHrYKTZVMy/h5E13y5UUy9pUqORGuTBuGbpEQchQvGpWvDP4NxdJehOn9BBF26UimB3QHxhzNe481XBX9IUDJmNx/I/o6owv/v/e5wMNeEmegQBtw2v9uiseQ/7uQUh0aW9Aa9AXnvtVqoINYgO14dleaG+PSbmpAGwpxbT6zJVAHfXg8ouSX/NgI2Id5ASZf8R3AgMBAAEwDQYJKoZIhvcNAQELBQADggEBAA6I8kZ4Kd9D1GHkRbrMo3TGYsy0fXt8qVLLtnk38iDE2g2JOiAwZUWVQSU5ksgslHeyjFI9YDp8gw2hKtzveCyZYGs5jDppqaG4QMfxKDwZBY4HEq5Np6pjE2bWu3Mmc3PZ+DWuRbsAXGvcCqTY41Sz5So3xzPW3ijfXh42RUq+QkE0mgeVI8KpPZ8xfEpiLr1fsRw5mdpH8Xr77FZskVXZVnhhkGVebFYU3r4mGhsFEoNyZjUVwiOHma4lEeY48eyIjnDzppIc6ycczoggqarYjDAkfoB1dQrtOoSwcXsbY7M420RGvC2CLILuIi5zH+ejlemyOY/oy9FcT1gI72Q=',
  //   ),
  //   1 => 
  //   array (
  //     'encryption' => false,
  //     'signing' => true,
  //     'type' => 'X509Certificate',
  //     'X509Certificate' => 'MIIC4DCCAcigAwIBAgIQTX01jYrwZL9PlWV9F0utpzANBgkqhkiG9w0BAQsFADAsMSowKAYDVQQDEyFBREZTIFNpZ25pbmcgLSBhZGZzLnJhbGVpZ2huYy5nb3YwHhcNMTkwNDA3MjExMzAxWhcNMjAwNDA2MjExMzAxWjAsMSowKAYDVQQDEyFBREZTIFNpZ25pbmcgLSBhZGZzLnJhbGVpZ2huYy5nb3YwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDFAO33Jw77CP4/978Jp4lWLh8GI6PK0OVZ9AbozXyDgzHFksRZi7wIjdcI4y6COvieQwPe/Cw8LzUsviWhSa27uYOapBUs17Fz+piENe/54WVjyHMGRO7x5yEfAsIhUGiplQ2n8+ZJbTjXfkrvvjEvMDS0BPV3IpVWhF+Fqt+TtiruOYsYC1IlDIM6XnD/Nx6JCJDWP5vY5bm6l85pCqL7wI5DAC97G0fy/TZMai1e+x7vWEtsvMndProIv/HdqAkCMfVjKKT1t/c+f2zRNJHIVUg8I1iq/3lS7xO64CcCpnz5L4Es7vTb6UfCKN7B/M/hYRtYw391fMNbW/7Q4kjLAgMBAAEwDQYJKoZIhvcNAQELBQADggEBAAykY2YDONAswI2uDrhHLywaTNsMHOQ9tYPp467CFJ+g4bDIY4/YNQJ/dxqANRX/2SH8scWJfZdyQFKSqW6krpXp6e5oQXaUgk7cnG1Sqt0vysZJeb2NzsnjSAwfOSWCBO0BAR77O9KeEKX9NQHxxCn4gWxgaIwO97/XH5V3NqanWjZUyPjEQuLNEXh8mQipJ9u8UvaqC8+hYIqJD+Mq8oUYUyGpXdgUYFWAsAtS+1T8MazLm3Ss3sYgRbsUvjoP2EDAedKUJScttWMXSlPNT9tAqTK0mhlTGkFIOR9aJiRlnukj26z8b3blGtF8cMOEU+p0ZRNY5HN7T3fsab89VLc=',
  //   ),
  // ),
  // 'saml20.sign.assertion' => false,
);
