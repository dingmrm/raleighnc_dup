<?php
$metadata['http://raleighncportaldev.prod.acquia-sites.com/simplesaml/module.php/saml/sp/metadata.php/cor-sp'] = array (
  'entityid' => 'http://raleighncportaldev.prod.acquia-sites.com/simplesaml/module.php/saml/sp/metadata.php/cor-sp',
  'contacts' => 
  array (
    0 => 
    array (
      'contactType' => 'technical',
      'givenName' => 'City of Raleigh IT',
      'emailAddress' => 
      array (
        0 => 'ITDrupalSiteAdmin@raleighnc.gov',
      ),
    ),
  ),
  'metadata-set' => 'shib13-sp-remote',
  'AssertionConsumerService' => 
  array (
    0 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST',
      'Location' => 'http://beta-dev.raleighnc.gov/simplesaml/module.php/saml/sp/saml2-acs.php/cor-sp',
      'index' => 0,
    ),
    1 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:1.0:profiles:browser-post',
      'Location' => 'http://beta-dev.raleighnc.gov/simplesaml/module.php/saml/sp/saml1-acs.php/cor-sp',
      'index' => 1,
    ),
    2 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:2.0:bindings:HTTP-Artifact',
      'Location' => 'http://beta-dev.raleighnc.gov/simplesaml/module.php/saml/sp/saml2-acs.php/cor-sp',
      'index' => 2,
    ),
    3 => 
    array (
      'Binding' => 'urn:oasis:names:tc:SAML:1.0:profiles:artifact-01',
      'Location' => 'http://beta-dev.raleighnc.gov/simplesaml/module.php/saml/sp/saml1-acs.php/cor-sp/artifact',
      'index' => 3,
    ),
  ),
  'keys' => 
  array (
    0 => 
    array (
      'encryption' => false,
      'signing' => true,
      'type' => 'X509Certificate',
      'X509Certificate' => 'MIIESzCCAzOgAwIBAgIJAKKFiiQNJlGYMA0GCSqGSIb3DQEBCwUAMIG7MQswCQYDVQQGEwJVUzEXMBUGA1UECAwOTm9ydGgtQ2Fyb2xpbmExEDAOBgNVBAcMB1JhbGVpZ2gxGDAWBgNVBAoMD0NpdHkgb2YgUmFsZWlnaDEfMB0GA1UECwwWSW5mb3JtYXRpb24gVGVjaG5vbG9neTEWMBQGA1UEAwwNcmFsZWlnaG5jLmdvdjEuMCwGCSqGSIb3DQEJARYfSVREcnVwYWxTaXRlQWRtaW5AcmFsZWlnaG5jLmdvdjAeFw0xOTA3MjUxNjIxMjhaFw0yOTA3MjQxNjIxMjhaMIG7MQswCQYDVQQGEwJVUzEXMBUGA1UECAwOTm9ydGgtQ2Fyb2xpbmExEDAOBgNVBAcMB1JhbGVpZ2gxGDAWBgNVBAoMD0NpdHkgb2YgUmFsZWlnaDEfMB0GA1UECwwWSW5mb3JtYXRpb24gVGVjaG5vbG9neTEWMBQGA1UEAwwNcmFsZWlnaG5jLmdvdjEuMCwGCSqGSIb3DQEJARYfSVREcnVwYWxTaXRlQWRtaW5AcmFsZWlnaG5jLmdvdjCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBAMcOgbMFKAV2BitHrIdNRsVC86c5dDDkmTLXZHgy/cqE4V84i8inmi4HlisiLioIeiGdp/8z6rwOAhJhUfiqlbvmYCAYP7M9egMyKWXahUyngKP+nbbxhob51rO7mU3xvZFlG6p8S/r8hSarwcvmJjssq4fDnxJh6kNeQTZmVOZAN1C72GmB8dL0mKn7U6DIa0iDkihS32Axg+i632YsPRCWQasPMzp+fFI3Nr6iilu8hDQYAhfs9GFL0IKZ55L0Cs8hPoT/pA2nDE1jK98q4auhk5Rd7PniVwhU7xyrKUCeO/Bnmd3rKRrn46F9GDWeDJ2Q5Fm7Re40RMhgHlE+PbsCAwEAAaNQME4wHQYDVR0OBBYEFLTDr0cjPy+VG/9oBww9PKw8a8SNMB8GA1UdIwQYMBaAFLTDr0cjPy+VG/9oBww9PKw8a8SNMAwGA1UdEwQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAGsQ15guR95GWfBH2wnkScmAu35ZHnt+XcaIdigWP5tsLaVIDOCpFUdk+IKxT3fCrKisUFIl4oWbA8XilfKkMYEzdGCt3Dy8edobO8s3hsijMV1M+lhzd5IhK8lm6effi9giVDnsylWwqycQWiwUCFX7oMNuhe0jdzr6NuxSH9mL0fMzyHMVQf/XOOyOcoxhta8TawMIUImwXnR2OuZnozc40DTq3i0qsd6alP4cOyeCBIk5yz5YnkdTQNM+E70h1kvGzL+tDCV9m2oeigX2PHV7YocQf5qnxO5abux65UkSuZ8F+B3s5cP8BELnCF4nNPZkLP6UyhhTnxKXwSPRZWk=',
    ),
    1 => 
    array (
      'encryption' => true,
      'signing' => false,
      'type' => 'X509Certificate',
      'X509Certificate' => 'MIIESzCCAzOgAwIBAgIJAKKFiiQNJlGYMA0GCSqGSIb3DQEBCwUAMIG7MQswCQYDVQQGEwJVUzEXMBUGA1UECAwOTm9ydGgtQ2Fyb2xpbmExEDAOBgNVBAcMB1JhbGVpZ2gxGDAWBgNVBAoMD0NpdHkgb2YgUmFsZWlnaDEfMB0GA1UECwwWSW5mb3JtYXRpb24gVGVjaG5vbG9neTEWMBQGA1UEAwwNcmFsZWlnaG5jLmdvdjEuMCwGCSqGSIb3DQEJARYfSVREcnVwYWxTaXRlQWRtaW5AcmFsZWlnaG5jLmdvdjAeFw0xOTA3MjUxNjIxMjhaFw0yOTA3MjQxNjIxMjhaMIG7MQswCQYDVQQGEwJVUzEXMBUGA1UECAwOTm9ydGgtQ2Fyb2xpbmExEDAOBgNVBAcMB1JhbGVpZ2gxGDAWBgNVBAoMD0NpdHkgb2YgUmFsZWlnaDEfMB0GA1UECwwWSW5mb3JtYXRpb24gVGVjaG5vbG9neTEWMBQGA1UEAwwNcmFsZWlnaG5jLmdvdjEuMCwGCSqGSIb3DQEJARYfSVREcnVwYWxTaXRlQWRtaW5AcmFsZWlnaG5jLmdvdjCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBAMcOgbMFKAV2BitHrIdNRsVC86c5dDDkmTLXZHgy/cqE4V84i8inmi4HlisiLioIeiGdp/8z6rwOAhJhUfiqlbvmYCAYP7M9egMyKWXahUyngKP+nbbxhob51rO7mU3xvZFlG6p8S/r8hSarwcvmJjssq4fDnxJh6kNeQTZmVOZAN1C72GmB8dL0mKn7U6DIa0iDkihS32Axg+i632YsPRCWQasPMzp+fFI3Nr6iilu8hDQYAhfs9GFL0IKZ55L0Cs8hPoT/pA2nDE1jK98q4auhk5Rd7PniVwhU7xyrKUCeO/Bnmd3rKRrn46F9GDWeDJ2Q5Fm7Re40RMhgHlE+PbsCAwEAAaNQME4wHQYDVR0OBBYEFLTDr0cjPy+VG/9oBww9PKw8a8SNMB8GA1UdIwQYMBaAFLTDr0cjPy+VG/9oBww9PKw8a8SNMAwGA1UdEwQFMAMBAf8wDQYJKoZIhvcNAQELBQADggEBAGsQ15guR95GWfBH2wnkScmAu35ZHnt+XcaIdigWP5tsLaVIDOCpFUdk+IKxT3fCrKisUFIl4oWbA8XilfKkMYEzdGCt3Dy8edobO8s3hsijMV1M+lhzd5IhK8lm6effi9giVDnsylWwqycQWiwUCFX7oMNuhe0jdzr6NuxSH9mL0fMzyHMVQf/XOOyOcoxhta8TawMIUImwXnR2OuZnozc40DTq3i0qsd6alP4cOyeCBIk5yz5YnkdTQNM+E70h1kvGzL+tDCV9m2oeigX2PHV7YocQf5qnxO5abux65UkSuZ8F+B3s5cP8BELnCF4nNPZkLP6UyhhTnxKXwSPRZWk=',
    ),
  ),
);
