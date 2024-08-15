<?php
if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ] ) && $_ENV[ 'PANTHEON_ENVIRONMENT' ] == "live" ) {
	$metadata[ 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/' ] = array (
		'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'contacts' =>  array (),
		'metadata-set' => 'saml20-idp-remote',
		'SingleSignOnService' =>  array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
			1 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'SingleLogoutService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'ArtifactResolutionService' =>  array (),
		'NameIDFormats' => array (),
		'keys' => array (
			0 => array (
				'encryption' => false,
				'signing' => true,
				'type' => 'X509Certificate',
				'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQYtyv01aS0pVOr3rQEJIALzANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMzAyMTAxODEwNDJaFw0yNjAyMTAxODEwMzlaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAss4escdzmyTBYYWB8dYASh9spbxIGV3eWDJHDFd7L2thhZwelEd/rSdDikLuhooLQUpa+XOlZ0/mV8AtTUYgkIGhrPKwnTjjDguFkvSXnjBivOw6EKpHEKtO3ryKMFv8PLBmW+heciGxIpteV57+IO48943/ND/6efa+RhuW6toAlZLqdm6GhpDo8LgkKw45iTN8Y65pPY/Mjs9te0m1UnmyL4vt54MCBM81ms/eRjL9va7UiAGzVuKO6sF0XTgzw352cJdBMgsee6Dn5sGeQYykD1xnyG6mG+bIFMOSCYozkFsglE7tx027wquurZW71lYY8u2LryekJqAqzYKKYQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQAKHL8ZYx3gx4XVUBzCJaFK3NoNbeVKrVN8Dv+b/vYLs25MAv0MyHDYfiLOa9moqt7bfDYb+C26Q/CLiG1AovrDOMd9vjXlVfuzWmLfT8lFq2NB57sKUdfuOMW0O+rnEyeD2x8O6GR/AYpodgYANSD9p6F71dRQ8dtur7YOX8ccNxcilJoJFe5GzSKkWcIF7u3WvitS4o7e5g2oAH0GLMn7amgYz9D5atYawEkBLgiFkLl1fa2UoYCUUHA1QUqQG+hW3GOvP7OeMYoP/UXusXSu1b0CyuvOK+xirG8o0U7B7WZOoFISkUpA2Z7hTsFPfYKrXTQKbANvQRJG7G2knYEI',
			),
		),
	);

} else if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ] ) && $_ENV[ 'PANTHEON_ENVIRONMENT' ] == "dev" ) {    
	$metadata['https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/' ] = array (
		'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'contacts' => array (),
		'metadata-set' => 'saml20-idp-remote',
		'SingleSignOnService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
			1 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'SingleLogoutService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'ArtifactResolutionService' => array (),
		'NameIDFormats' => array (),
		'keys' => array (
			0 => array (
				'encryption' => false,
				'signing' => true,
				'type' => 'X509Certificate',
				'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQSgPlcm/w0L1O98LF5W5z5DANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMzAxMjAyMTEyNTFaFw0yNjAxMjAyMTEyNDhaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAyy2HzfU5axKGmWRh7+R28KK6yYy32PMRfiWQFvmJ1n5vLfv6qjjp5PI0paUlHBv26A8MBekcKkNcGbwQ5ubbfIZlvpJcyW4usIoomklyouccWJ2TmA2a7dHKikF7Vqwdice4s96Ec5pJ88Tjt0xdRTzT8bcTK50G7FVTfcP4yO3n6ZnZb7Lp1BaS4R5UWg6RN8KKWGdF+VXGG8Jbx+YDeI6CpWw6J3wrrgc4YMtW7MgILeZdX2qVoz5W+xXsumPjbdyXKla0LBZiCMa9X/rqxuhmiSJZskP43yNuWkw6gXY0uLR+F/yt6AeE+F/Ayl1rl1X5350n40TvDsYMd/F2gQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQBnn+xSVzGWSGp/O304xSKQBmeAJIWe9XMi/GWvdUd+XZwox+hD9OEA1af+pQUChIcvhHijZmAaPs576nPBa6G/4P7IzKOkLmuurDxl18sfxdrBs7gKwXvtK1Y9AwdYeXVR/FtKk7MVVXr7FWfosVOv3mYOvrZrexDJ6/k28qEhodPKtmqKYq4ZDNDT1Oz2EAYHzbXQjK7OhGE34IU4k7NJ446Udz4H5y9IYVV/xs3kDgeiXS9g8LqgSMiTnqiTjQ9Wo2Elnv8Q07lFvk5QPnL+t/2uEe1NhViIjv/jLCPlMzsrEZldrc59Z1GYBl+IgyYSRat/a+x6EXDezCFz2lQL',
			),
		),
	);

} else if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ] ) && $_ENV[ 'PANTHEON_ENVIRONMENT' ] == "test" ) {
	$metadata['https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/' ] = array (
		'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'contacts' => array (),
		'metadata-set' => 'saml20-idp-remote',
		'SingleSignOnService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
			1 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'SingleLogoutService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'ArtifactResolutionService' => array (),
		'NameIDFormats' => array (),
		'keys' => array (
			0 => array (
				'encryption' => false,
				'signing' => true,
				'type' => 'X509Certificate',
				'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQFZ0bgcI2tJBLTXR5egSdajANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMjEwMjAxNzIyNDZaFw0yNTEwMjAxNzIyNTVaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAsgdyMEYM7dA966UjIGXRmr0Gpp6lPGzavCurSayf1zWLBye0NsPHkprfjBl8wfN+WxDXuCf/Ta5n1k0TmRNMeNULeuAHxZHndSNtfANiHAJ8o6y5zwiDiXvXCRuBZ2ftlHWYDK8h3jLOQ4ZJrUCa7zKR16Xb4HSRNiHiHDtVS+PeXQ+I1K4BUDv8lrjV6U1pCxixOOysl87Y7tVDamhxmTmLdHLidyvDoNc+BeNPiC26EehH8oU713M/QD1JgClp+Et4bFa8vyrzFaXq7GxXDxWa2EsOkViTP8Cdi6nQ9P98uyK+0EDhwxgMZGcHc9rq1aKlbqs5U25sDFSfb+hprQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQCv9+JjsW76V1qntZd2EUbbU7uP0wn1GITjbfq6EnWaWh66zoAkbgpYCZZ2eL26N+J7vwiMZvVvPcMbPF9L76xLZgUpHP1x2ZTKGQH00sjFMnbxjsyNnvkxSJpRjw1KH+bQ/31DDPOwYMwux0A9KTr92SZAN+6Ul15IY5eqIgY/n2wUZdL9lWoe4mlGF0NzRXIziF60ugf5FgtkfNZ63yFXAt6K2afLQFSIzf2esFQTDoi9Sqjw+SML0Iv3Qqp40B9Yg/Kf/lPrjxadVQZS6zz3QVXvmm9WwxLSgBW+wPyaNmYp12dGy7WTWNKaV8JSv+dQl6YPPAeoWxrnm6Vd3iYe',
			),
		),
	);

} else if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ]) && $_ENV[ 'PANTHEON_ENVIRONMENT' ] == "staging" ) {    
	$metadata[ 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/' ] = array (
		'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'contacts' => array (),
		'metadata-set' => 'saml20-idp-remote',
		'SingleSignOnService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
			1 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'SingleLogoutService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'ArtifactResolutionService' => array (),
		'NameIDFormats' => array (),
		'keys' => array (
			0 => array (
				'encryption' => false,
				'signing' => true,
				'type' => 'X509Certificate',
				'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQYqhQoOvmfYNATTbWfV359DANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yMzA5MTIxOTE2NTRaFw0yNjA5MTIxOTE2NTRaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs+mvkYQgmBmK4S+zGSxNrqiC49vxycHJ8SnGJyxcBxnMUC0pcIr25IH8EcBqFO9RFlrEm5Ch25ighjxnYoH5iE/6YMIy5Lu+L7zGg8TBVkcu0MptiS0wVkpX1IeXIXUuGLh60bz6is4h6yRN8icqTCw++oxsYlhKzfzDqjBMMWi+J6qY/xX2fy6JPtaVJwtsbCh0m/cLy/yTjJqdUCNpcuvfJYSQ9RfPzyi1s28S2F+LeSngMNMv6SxcASfJ1rTHNzWEOd8m8LFS9jmpt+k7jyGknFBpek8MlzpLvR9DV4k+X9VMyaxWjs2jgiNHXfFdmodkDphKGQJjX1l6SCv3lQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQAqrLqoCOKRhSPYeG17GB0IhZRPNuModNmc3/7BAxCHl/tr17o+2uoqdbFIzrswNmxRxB4RL5qCfDfFukrdxPYVR9G+P2Bu1FHfPVsu2jhc6aqVAxPjBiRY0rCEPJ69tsKH9QyheHCFE3IJPA/tmXN6q/laAEEFYRrWxc42qstQsuTSHEddzeLEeZXGUuUDlE7KzWuOHbxLwfH/gd6RvpOCr0o05+b9SoWhgSz2yf6W8FSzw1quSWuqulyaLivN7pFaA/WEfkoydyMslKVAmIC5Svugy7qTLXkTjPQOBx6X9UUlZZvyJwa113myoIpxspZ8PT7474md1Xm4+aNIY41U',
			),
		),
	);

} else if( isset( $_ENV[ 'PANTHEON_ENVIRONMENT' ]) && $_ENV[ 'PANTHEON_ENVIRONMENT' ] == "qa" ) {    
	$metadata[ 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/' ] = array (
		'entityid' => 'https://sts.windows.net/f03ae146-d945-4924-95c0-7b661c30ddbb/',
		'contacts' => array (),
		'metadata-set' => 'saml20-idp-remote',
		'SingleSignOnService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
			1 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'SingleLogoutService' => array (
			0 => array (
				'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Redirect',
				'Location' => 'https://login.microsoftonline.com/f03ae146-d945-4924-95c0-7b661c30ddbb/saml2',
			),
		),
		'ArtifactResolutionService' => array (),
		'NameIDFormats' => array (),
		'keys' => array (
			0 => array (
				'encryption' => false,
				'signing' => true,
				'type' => 'X509Certificate',
				'X509Certificate' => 'MIIC8DCCAdigAwIBAgIQWbkCwMe44apE/XcivehPqjANBgkqhkiG9w0BAQsFADA0MTIwMAYDVQQDEylNaWNyb3NvZnQgQXp1cmUgRmVkZXJhdGVkIFNTTyBDZXJ0aWZpY2F0ZTAeFw0yNDA4MTUxNzE4MDRaFw0yNzA4MTUxNzE4MDRaMDQxMjAwBgNVBAMTKU1pY3Jvc29mdCBBenVyZSBGZWRlcmF0ZWQgU1NPIENlcnRpZmljYXRlMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvKFcOMY1Fuml4pchj2mZJB7qIvW+RxHvWTyw+8JM7vQK2+b2LXBnxDblfd6T3JU2GU929gyBFIj3wKcuCByCLRced8NoVl7G2YlP7pxCQio77OuDh/e4UUYfHnyz41Jzi1g9Sf8vz9TBkjLoM1p49hRcd3MK12C146juCIltRWO1zRiZQJjHp4ETUTRq3HKP3Bm29YY+3jfOQik7SKx+QgaA4ye5dSZzQTRhOlDhoCmUa+ttiSm8876Oq4hA3lnEIiV27CRJ6rPM8tZqlpD8NFEnGDg2YE3i1XYHbg9M/VgtY9bAhE1IEO33+OjSM/3iIHXd1aZIF+r0JAqLBJDgMQIDAQABMA0GCSqGSIb3DQEBCwUAA4IBAQCZWGSis+evk07iktuKnxxl++WSpRoWGDYCoYdd+D7l+Gs6VawAA7LwQkqPzSJpM1q8aix0rDBDqMKZHFf3Bs2mSurbFXypTz6ozvURM9DLBaVSxNbf0FCjtYWQj62GCb25lSdAoYk+OQ7KHVM4Einl2xA+hs/5nntTliUpMB3zp6LyYJuRXVIrPSw9DxBFHNFkqEEMoyvwSRQRDOS0W8+ZXh+F3tlaKfvadHOq0bPT4f1u3KvGLye3AfWwAdkxdnECy4fSD9wVErN6MltOAiyizxDZQefOGnynUEpSg6iwJ1BibW5YnuL4gxxTu7my9VXi+juLezBmF/6FLkeqrYg+',
			),
		),
	);
}
